import { GameNameModel, JeopardyModel, SurveyGameModel, TranslateSongQuizModel, TriviaQuestion } from "./generatedApi";
import { MysteryImageRound } from "./Model/MysteryImageModel";
import { TimelineShowdownRound } from "./Model/TimelineShowdownModel";


export const fetchNameGame = async (): Promise<GameNameModel> => {
    const response = await fetch(`${window.location.origin}/GameShow/TestData/JuliaColleagueNameGame.json`);
    if (!response.ok) {
        throw new Error('Network response was not ok');
    }
    const data: GameNameModel = await response.json();
    return data;
};


export const fetchJeopardy = async (): Promise<JeopardyModel[]> => {
    const response = await fetch(`${window.location.origin}/GameShow/TestData/JeopardyData.json`);
    if (!response.ok) {
        throw new Error('Network response was not ok');
    }
    const data: JeopardyModel[] = await response.json();
    return data;
};

export const fetchTranslateGame= async (): Promise<TranslateSongQuizModel[]> => {
    const response = await fetch(`${window.location.origin}/GameShow/TestData/mohippaTranslate.json`);
    if (!response.ok) {
        throw new Error('Network response was not ok');
    }
    const data: TranslateSongQuizModel[] = await response.json();
    return data;
};


export const fetchSurveyGame = async (): Promise<SurveyGameModel> => {
    const response = await fetch(`${window.location.origin}/GameShow/TestData/JuliaLotrSurvey.json`);
    console.log(response)
    if (!response.ok) {
        throw new Error('Network response was not ok');
    }
    const data: SurveyGameModel = await response.json();
    return data;
};


export const fetchTriviaGame = async (): Promise<TriviaQuestion[]> => {
    const response = await fetch(`${window.location.origin}/GameShow/TestData/NewYear2025.json`);
    if (!response.ok) {
        throw new Error('Network response was not ok');
    }
    const data: TriviaQuestion[] = await response.json();
    return data;
};

export const fetchMysteryImageGame = async (): Promise<MysteryImageRound[]> => {
    const response = await fetch(`${window.location.origin}/GameShow/TestData/MysteryImageReveal.json`);
    if (!response.ok) {
        throw new Error('Network response was not ok');
    }
    const data: MysteryImageRound[] = await response.json();
    return data;
};

export const fetchTimelineShowdown = async (): Promise<TimelineShowdownRound[]> => {
    const response = await fetch(`${window.location.origin}/GameShow/TestData/TimelineShowdown.json`);
    if (!response.ok) {
        throw new Error('Network response was not ok');
    }
    const data: TimelineShowdownRound[] = await response.json();
    return data;
};