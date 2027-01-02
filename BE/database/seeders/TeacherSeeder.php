<?php

namespace Database\Seeders;

use App\Models\Teacher;
use Illuminate\Database\Seeder;

/**
 * Seeder Guru SMAN 1 Parakansalak.
 *
 * Sumber: file C._DATA_PEGAWAI.xlsx, sheet DATA PEGAWAI.
 *
 * HANYA field publik yang dipakai: nama, jabatan (role),
 * dan mata pelajaran (subject, diambil dari jabatan).
 *
 * TIDAK dimasukkan ke seeder ini (dan tidak boleh masuk ke
 * API publik / website): NIP, NUPTK, tempat/tanggal lahir,
 * alamat, pendidikan, dan data pribadi lainnya.
 *
 * Dari 47 baris di file, 32 baris masuk ke seeder ini
 * (guru + Kepala Sekolah). 15 baris TIDAK masuk:
 * 14 staf / non-guru dan 1 baris tanpa jabatan
 * (Lala Agusalim, S.Pd — jabatan kosong di file).
 */
class TeacherSeeder extends Seeder
{
    public function run(): void
    {
        $teachers = [
            ['name' => 'Didin Jamaludin, S.Pd. M.Pd.', 'role' => 'Kepala Sekolah', 'subject' => null],
            ['name' => 'Dadang Sucipto, S.Pd', 'role' => 'Guru Matematika', 'subject' => 'Matematika'],
            ['name' => 'Efendi, S.Pd', 'role' => 'Guru PJOK', 'subject' => 'PJOK'],
            ['name' => 'Efendi, S,Ag', 'role' => 'Guru Bahasa Arab', 'subject' => 'Bahasa Arab'],
            ['name' => 'Eris Rustandi, M.Pd., M.Si.', 'role' => 'Guru Biologi', 'subject' => 'Biologi'],
            ['name' => 'Ida Wardatul Hasanah, S.Pd', 'role' => 'Guru Ekonomi', 'subject' => 'Ekonomi'],
            ['name' => 'Lia Lusdiana, S.Si', 'role' => 'Guru Kimia', 'subject' => 'Kimia'],
            ['name' => 'Siti Nuraeni Mitra, M.Pd', 'role' => 'Guru Pendidikan Agama Islam', 'subject' => 'Pendidikan Agama Islam'],
            ['name' => 'Rika Rusmiati, S.Pd', 'role' => 'Guru Bahasa Inggris', 'subject' => 'Bahasa Inggris'],
            ['name' => 'Ejang Ayi S, S.Pd', 'role' => 'Guru PJOK', 'subject' => 'PJOK'],
            ['name' => 'Neni Lastini, S.Pd', 'role' => 'Guru Bahasa Indonesia', 'subject' => 'Bahasa Indonesia'],
            ['name' => 'Restu Meila Suharyani, S.Pd', 'role' => 'Guru Fisika', 'subject' => 'Fisika'],
            ['name' => 'Cece Najimudin, S.Pd', 'role' => 'Guru BP/BK', 'subject' => 'BP/BK'],
            ['name' => 'Kustini, M.Pd', 'role' => 'Guru Bahasa Inggris', 'subject' => 'Bahasa Inggris'],
            ['name' => 'Fiqri Hasan, S.Pd', 'role' => 'Guru Matematika', 'subject' => 'Matematika'],
            ['name' => 'Siti Patimah, S.Pd', 'role' => 'Guru Biologi', 'subject' => 'Biologi'],
            ['name' => 'Yolanda Rizky Gumelar, S.Pd', 'role' => 'Guru PPKn', 'subject' => 'PPKn'],
            ['name' => 'Gita Lusiana, M.Pd', 'role' => 'Guru Bahasa Inggris', 'subject' => 'Bahasa Inggris'],
            ['name' => 'Rafly Wibiansyah, S.Pd', 'role' => 'Guru PJOK', 'subject' => 'PJOK'],
            ['name' => 'Yunita Rahmawati, S.Pd', 'role' => 'Guru Prakarya', 'subject' => 'Prakarya'],
            ['name' => 'Malati Ligar Munggaran, S.Hum', 'role' => 'Guru Sejarah', 'subject' => 'Sejarah'],
            ['name' => 'Siska Siti Nurafifah, S.Pd', 'role' => 'Guru PPKn', 'subject' => 'PPKn'],
            ['name' => 'Tisa Exaktiningtyas Susilo, S.Pd', 'role' => 'Guru Bahasa Indonesia', 'subject' => 'Bahasa Indonesia'],
            ['name' => 'Ridha Alfiyani, S.Pd', 'role' => 'Guru Matematika', 'subject' => 'Matematika'],
            ['name' => 'Putri Yuniarti, S.Pd', 'role' => 'Guru Bahasa Indonesia', 'subject' => 'Bahasa Indonesia'],
            ['name' => 'Ika Siti Nurjanah, S.Pd', 'role' => 'Guru Geografi', 'subject' => 'Geografi'],
            ['name' => 'Tasya Nurvianita, S.Pd', 'role' => 'Guru Fisika', 'subject' => 'Fisika'],
            ['name' => 'Salman Lukmansyah Suminta, S.I.Kom', 'role' => 'Guru TIK', 'subject' => 'TIK'],
            ['name' => 'Syifa Senja Sabilillah, S.Pd', 'role' => 'Guru Sejarah', 'subject' => 'Sejarah'],
            ['name' => 'Fajar Ramadhan In\'Yus, S.Pd', 'role' => 'Guru Seni', 'subject' => 'Seni'],
            ['name' => 'Berna Filki Sadudi, S.Pd', 'role' => 'Guru Geografi', 'subject' => 'Geografi'],
            ['name' => 'Erni Mulyani, S.Pd', 'role' => 'Guru Sosiologi', 'subject' => 'Sosiologi'],
        ];

        foreach ($teachers as $index => $teacher) {
            Teacher::create([
                'name' => $teacher['name'],
                'role' => $teacher['role'],
                'subject' => $teacher['subject'],
                'unit' => null,
                'photo' => null,
                'is_active' => true,
                'sort_order' => $index + 1,
            ]);
        }
    }
}