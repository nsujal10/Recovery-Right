import { JournalsService } from './journals.service';
import { CreateJournalDto } from './dto/journal.dto';
export declare class JournalsController {
    private readonly journalsService;
    constructor(journalsService: JournalsService);
    create(userId: string, dto: CreateJournalDto): Promise<{
        id: string;
        userId: string;
        createdAt: Date;
        title: string;
        content: string;
    }>;
    getAll(userId: string): Promise<{
        id: string;
        userId: string;
        createdAt: Date;
        title: string;
        content: string;
    }[]>;
    getOne(userId: string, id: string): Promise<{
        id: string;
        userId: string;
        createdAt: Date;
        title: string;
        content: string;
    }>;
    delete(userId: string, id: string): Promise<{
        id: string;
        userId: string;
        createdAt: Date;
        title: string;
        content: string;
    }>;
}
