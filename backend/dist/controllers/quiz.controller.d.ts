import { Request, Response } from "express";
declare function createQuizHandler(req: Request, res: Response): Promise<void>;
declare function getAllQuizzesHandler(req: Request, res: Response): Promise<void>;
declare function getQuizByIdHandler(req: Request, res: Response): Promise<void>;
declare function deleteQuizHandler(req: Request, res: Response): Promise<void>;
export { deleteQuizHandler, createQuizHandler, getAllQuizzesHandler, getQuizByIdHandler, };
