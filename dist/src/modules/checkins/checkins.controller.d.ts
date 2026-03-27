import { CheckinsService } from './checkins.service';
import { CreateCheckinDto } from './dto/checkin.dto';
export declare class CheckinsController {
    private readonly checkinsService;
    constructor(checkinsService: CheckinsService);
    create(userId: string, dto: CreateCheckinDto): Promise<{
        id: string;
        date: Date;
        userId: string;
        createdAt: Date;
        mood: number | null;
        energy: number | null;
        sleep: number | null;
        notes: string | null;
    }>;
    getAll(userId: string): Promise<{
        id: string;
        date: Date;
        userId: string;
        createdAt: Date;
        mood: number | null;
        energy: number | null;
        sleep: number | null;
        notes: string | null;
    }[]>;
    getToday(userId: string): Promise<{
        id: string;
        date: Date;
        userId: string;
        createdAt: Date;
        mood: number | null;
        energy: number | null;
        sleep: number | null;
        notes: string | null;
    } | null>;
    getStreak(userId: string): Promise<number>;
}
