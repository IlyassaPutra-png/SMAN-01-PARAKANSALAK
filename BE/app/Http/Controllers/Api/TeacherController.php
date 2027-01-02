<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\TeacherRequest;
use App\Http\Resources\TeacherResource;
use App\Models\Teacher;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class TeacherController extends Controller
{
    /**
     * List guru yang aktif, bisa difilter ?subject= dan ?search=.
     */
    public function index(Request $request)
    {
        $teachers = Teacher::query()
            ->where('is_active', true)
            ->when($request->filled('subject'), function ($query) use ($request) {
                $query->where('subject', $request->subject);
            })
            ->when($request->filled('search'), function ($query) use ($request) {
                $query->where(function ($q) use ($request) {
                    $q->where('name', 'like', '%' . $request->search . '%')
                        ->orWhere('role', 'like', '%' . $request->search . '%');
                });
            })
            ->orderBy('sort_order')
            ->orderBy('name')
            ->paginate(20);

        return TeacherResource::collection($teachers);
    }

    /**
     * Satu guru.
     */
    public function show(Teacher $teacher)
    {
        return new TeacherResource($teacher);
    }

    /**
     * Tambah guru (admin).
     */
    public function store(TeacherRequest $request)
    {
        $data = $request->validated();

        if ($request->hasFile('photo')) {
            $data['photo'] = $request->file('photo')->store('guru', 'public');
        }

        $teacher = Teacher::create($data);

        return (new TeacherResource($teacher))
            ->response()
            ->setStatusCode(201);
    }

    /**
     * Ubah guru (admin).
     */
    public function update(TeacherRequest $request, Teacher $teacher)
    {
        $data = $request->validated();

        if ($request->hasFile('photo')) {
            if ($teacher->photo) {
                Storage::disk('public')->delete($teacher->photo);
            }
            $data['photo'] = $request->file('photo')->store('guru', 'public');
        }

        $teacher->update($data);

        return new TeacherResource($teacher);
    }

    /**
     * Hapus guru (admin).
     */
    public function destroy(Teacher $teacher)
    {
        if ($teacher->photo) {
            Storage::disk('public')->delete($teacher->photo);
        }

        $teacher->delete();

        return response()->json(['message' => 'Guru berhasil dihapus.']);
    }
}