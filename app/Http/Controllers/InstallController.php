<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\File;
use App\Models\User;

class InstallController extends Controller
{
    public function welcome()
    {
        return view('install.welcome');
    }

    public function requirements()
    {
        $requirements = [
            'php' => version_compare(PHP_VERSION, '8.2.0', '>='),
            'bcmath' => extension_loaded('bcmath'),
            'ctype' => extension_loaded('ctype'),
            'json' => extension_loaded('json'),
            'mbstring' => extension_loaded('mbstring'),
            'openssl' => extension_loaded('openssl'),
            'pdo' => extension_loaded('pdo'),
            'tokenizer' => extension_loaded('tokenizer'),
            'xml' => extension_loaded('xml'),
            'curl' => extension_loaded('curl'),
        ];

        $allPassed = !in_array(false, $requirements, true);

        return view('install.requirements', compact('requirements', 'allPassed'));
    }

    public function permissions()
    {
        $permissions = [
            'storage/framework/' => is_writable(storage_path('framework')),
            'storage/logs/' => is_writable(storage_path('logs')),
            'bootstrap/cache/' => is_writable(base_path('bootstrap/cache')),
        ];

        $allPassed = !in_array(false, $permissions, true);

        return view('install.permissions', compact('permissions', 'allPassed'));
    }

    public function databaseForm()
    {
        return view('install.database');
    }

    public function saveDatabase(Request $request)
    {
        $request->validate([
            'db_host' => 'required',
            'db_port' => 'required',
            'db_database' => 'required',
            'db_username' => 'required',
        ]);

        // Test connection
        try {
            $pdo = new \PDO(
                "mysql:host={$request->db_host};port={$request->db_port};dbname={$request->db_database}",
                $request->db_username,
                $request->db_password
            );
        } catch (\PDOException $e) {
            return back()->with('error', 'Could not connect to the database. Please check your configuration. Error: ' . $e->getMessage())->withInput();
        }

        // Update .env
        $this->updateEnv([
            'DB_HOST' => $request->db_host,
            'DB_PORT' => $request->db_port,
            'DB_DATABASE' => $request->db_database,
            'DB_USERNAME' => $request->db_username,
            'DB_PASSWORD' => $request->db_password ? '"' . $request->db_password . '"' : '',
        ]);

        return redirect()->route('install.setup');
    }

    public function setupForm()
    {
        return view('install.setup');
    }

    public function runSetup(Request $request)
    {
        $request->validate([
            'admin_name' => 'required|string|max:255',
            'admin_email' => 'required|email|max:255',
            'admin_password' => 'required|min:8|confirmed',
        ]);

        try {
            // Run Migrations safely by clearing config cache first just in case
            Artisan::call('config:clear');
            Artisan::call('migrate', ['--force' => true]);

            // Install Dummy Data if requested
            if ($request->has('install_dummy_data')) {
                Artisan::call('db:seed', ['--class' => 'LegacyDataSeeder', '--force' => true]);
            }
            
            // Check if admin already exists (in case user runs setup twice or legacy seeded one)
            $admin = User::where('email', $request->admin_email)->first();
            
            if ($admin) {
                $admin->update([
                    'password' => Hash::make($request->admin_password),
                    'is_admin' => true,
                    'can_buy' => true,
                    'can_sell' => true,
                ]);
            } else {
                User::create([
                    'name' => $request->admin_name,
                    'email' => $request->admin_email,
                    'username' => explode('@', $request->admin_email)[0],
                    'password' => Hash::make($request->admin_password),
                    'role' => 'buyer', // default
                    'can_buy' => true,
                    'can_sell' => true,
                    'is_admin' => true,
                    'current_mode' => 'buyer',
                    'verified' => true,
                ]);
            }

            // Mark as installed
            $this->updateEnv([
                'APP_INSTALLED' => 'true',
            ]);

            return redirect()->route('install.complete');
            
        } catch (\Exception $e) {
            return back()->with('error', 'Setup failed: ' . $e->getMessage())->withInput();
        }
    }

    public function complete()
    {
        return view('install.complete');
    }

    private function updateEnv($data)
    {
        $path = base_path('.env');
        
        if (!file_exists($path)) {
            copy(base_path('.env.example'), $path);
        }

        $envFile = file_get_contents($path);
        
        // Split by new line
        $envRows = explode("\n", $envFile);

        foreach ($data as $key => $value) {
            $keyMatched = false;
            foreach ($envRows as $rowKey => $row) {
                if (strpos($row, $key . '=') === 0) {
                    $envRows[$rowKey] = $key . '=' . $value;
                    $keyMatched = true;
                    break;
                }
            }
            
            // If the key doesn't exist, append it
            if (!$keyMatched) {
                $envRows[] = "\n" . $key . '=' . $value;
            }
        }

        file_put_contents($path, implode("\n", $envRows));
    }
}
