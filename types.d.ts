import {Connection} from "mongoose"

interface Problem {
  _id: string;
  problem: string;
  practiceUrl: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  category: string;
  topic: string;
  isPaid: boolean;
  uploadedBy: string;
  createdAt: string;
  updatedAt: string;
}

declare global{
    var mongoose:{
        conn: Connection | null;
        promise: Promise < Connection > | null;

    }
}
export {}