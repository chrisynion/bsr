<?php

namespace App\Http\Controllers;

use App\Models\Message;
use App\Models\Product;
use App\Models\Notification;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class MessageController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'receiver_id' => 'required|exists:users,id',
            'product_id' => 'required|exists:products,id',
            'message' => 'required|string|max:1000',
        ]);

        $user = Auth::user();

        Message::create([
            'sender_id' => $user->id,
            'receiver_id' => $request->receiver_id,
            'product_id' => $request->product_id,
            'message' => $request->message,
            'is_read' => false,
        ]);

        // Notify receiver
        Notification::create([
            'user_id' => $request->receiver_id,
            'type' => 'message',
            'title' => 'New Message',
            'message' => "{$user->name} sent you a message",
        ]);

        return back()->with('message', 'Message sent');
    }

    public function markAsRead(Message $message)
    {
        if ($message->receiver_id !== Auth::id()) {
            abort(403);
        }

        $message->markAsRead();

        return back();
    }
}

