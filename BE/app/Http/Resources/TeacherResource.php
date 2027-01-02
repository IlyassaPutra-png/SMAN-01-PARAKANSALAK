<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Storage;

class TeacherResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'role' => $this->role,
            'subject' => $this->subject,
            'unit' => $this->unit,
            'photo_url' => $this->photo ? Storage::disk('public')->url($this->photo) : null,
            'is_active' => $this->is_active,
            'sort_order' => $this->sort_order,
        ];
    }
}