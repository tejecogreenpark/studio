import type { Icon as LucideIcon } from 'lucide-react';
import { Smile, Meh, Frown, BrainCircuit, Clock, Briefcase, Users, Lock, HelpCircle, Lightbulb, Laugh, Droplets, Sparkles, Clapperboard } from 'lucide-react';
import type { Mood, Reason, Goal } from './types';

export const moodOptions: { value: Mood; label: string; icon: LucideIcon }[] = [
    { value: 'senang/bersemangat', label: 'Senang / Bersemangat', icon: Smile },
    { value: 'netral/tenang', label: 'Netral / Tenang', icon: Meh },
    { value: 'sedih', label: 'Sedih', icon: Frown },
    { value: 'cemas/stress', label: 'Cemas / Stress', icon: BrainCircuit },
    { value: 'bosan', label: 'Bosan', icon: Clock },
];

export const reasonOptions: { value: Reason; label: string; description: string; icon: LucideIcon }[] = [
    { value: 'Karier atau Finansial', label: 'Karier atau Finansial', description: '(Kompetensi)', icon: Briefcase },
    { value: 'Hubungan', label: 'Hubungan', description: '(Percintaan, Keluarga, Teman)', icon: Users },
    { value: 'Rasa Terjebak atau Kurang Kendali', label: 'Rasa Terjebak', description: '(Otonomi)', icon: Lock },
    { value: 'Tidak Ada Alasan Khusus', label: 'Tidak Ada Alasan Khusus', description: '(Neurotisisme Umum)', icon: HelpCircle },
];

export const goalOptions: { value: Goal; label: string; icon: LucideIcon }[] = [
    { value: 'Merasa terinspirasi', label: 'Ingin terinspirasi', icon: Lightbulb },
    { value: 'Merasa terhibur tanpa berpikir', label: 'Hiburan ringan', icon: Laugh },
    { value: 'Menangis sepuasnya', label: 'Butuh pelampiasan', icon: Droplets },
    { value: 'Merasa lebih baik tentang dunia', label: 'Cari optimisme', icon: Sparkles },
];
