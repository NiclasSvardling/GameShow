import { JeopardyModel, JeopardyQuestion} from "../generatedApi";

export class JeopardyGameModel {
    id?: number;
    theme?: string | null
    questions: JeopardyQuestionModel[]


    constructor(m: JeopardyModel) {
        this.id = m.id;
        this.theme = m.theme;
        this.questions = m.questions
            ? m.questions.map(question => ({
                  ...question,
                  isRevealed: false,
                  isDone: false,
                  readingProgress: 0,
                  isReadingPaused: false,
              }))
            : []
 
    }
}

export interface JeopardyQuestionModel extends JeopardyQuestion {
    isRevealed:boolean;
    isDone:boolean;
    readingProgress?: number;
    isReadingPaused?: boolean;

}