import { AiService } from './ai.service';
import { ChatDto } from './dto/ai.dto';
export declare class AiController {
    private readonly aiService;
    constructor(aiService: AiService);
    chat(userId: string, dto: ChatDto): Promise<{
        id: string;
        userId: string;
        createdAt: Date;
        message: string;
        response: string;
    }>;
    getHistory(userId: string): Promise<{
        id: string;
        userId: string;
        createdAt: Date;
        message: string;
        response: string;
    }[]>;
}
