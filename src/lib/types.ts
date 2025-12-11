export type Mood = 'senang/bersemangat' | 'netral/tenang' | 'sedih' | 'cemas/stress' | 'bosan';
export type Reason = 'Karier atau Finansial' | 'Hubungan' | 'Rasa Terjebak atau Kurang Kendali' | 'Tidak Ada Alasan Khusus';
export type Goal = 'Merasa terinspirasi' | 'Merasa terhibur tanpa berpikir' | 'Menangis sepuasnya' | 'Merasa lebih baik tentang dunia';

export interface SurveyData {
    mood: Mood;
    reason?: Reason;
    goal: Goal;
}

export interface SurveyEntry extends SurveyData {
    timestamp: string;
}
