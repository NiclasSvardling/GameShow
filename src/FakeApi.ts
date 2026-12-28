import { GameNameModel, JeopardyModel, SurveyGameModel, TranslateSongQuizModel, TriviaQuestion } from "./generatedApi";
import { MysteryImageRound } from "./Model/MysteryImageModel";
import { TimelineShowdownRound } from "./Model/TimelineShowdownModel";
import { RealOrFakeHeadline } from "./Model/RealOrFakeHeadlineModel";
import { PoetryOrNoetryRound } from "./Model/PoetryOrNoetryModel";


export const fetchNameGame = async (): Promise<GameNameModel> => {
    const response = await fetch(`${window.location.origin}/GameShow/TestData/NameGameSwedishAuthorities.json`);
    if (!response.ok) {
        throw new Error('Network response was not ok');
    }
    const data: GameNameModel = await response.json();
    return data;
};


export const fetchJeopardy = async (): Promise<JeopardyModel[]> => {
    const response = await fetch(`${window.location.origin}/GameShow/TestData/NewYear2026/JeopardyData.json`);
    if (!response.ok) {
        throw new Error('Network response was not ok');
    }
    const data: JeopardyModel[] = await response.json();
    return data;
};

export const fetchTranslateGame= async (): Promise<TranslateSongQuizModel[]> => {
    const response = await fetch(`${window.location.origin}/GameShow/TestData/NewYear2026/TranslateSongData.json`);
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
    const response = await fetch(`${window.location.origin}/GameShow/TestData/NewYear2026/NewYear2026.json`);
    if (!response.ok) {
        throw new Error('Network response was not ok');
    }
    const data: TriviaQuestion[] = await response.json();
    return data;
};

export const fetchMysteryImageGame = async (): Promise<MysteryImageRound[]> => {
    const response = await fetch(`${window.location.origin}/GameShow/TestData/NewYear2026/MysteryImageReveal.json`);
    if (!response.ok) {
        throw new Error('Network response was not ok');
    }
    const data: MysteryImageRound[] = await response.json();
    return data;
};

export const fetchTimelineShowdown = async (): Promise<TimelineShowdownRound[]> => {
    const response = await fetch(`${window.location.origin}/GameShow/TestData/NewYear2026/TimelineShowdown.json`);
    if (!response.ok) {
        throw new Error('Network response was not ok');
    }
    const data: TimelineShowdownRound[] = await response.json();
    return data;
};

export const fetchRealOrFakeHeadlines = async (): Promise<RealOrFakeHeadline[]> => {
    const response = await fetch(`${window.location.origin}/GameShow/TestData/NewYear2026/RealOrFakeHeadlines.json`);
    if (!response.ok) {
        throw new Error('Network response was not ok');
    }
    const data: RealOrFakeHeadline[] = await response.json();
    return data;
};

export const fetchPoetryOrNoetry = async (): Promise<PoetryOrNoetryRound[]> => {
    const response = await fetch(`${window.location.origin}/GameShow/TestData/NewYear2026/PoetryOrNoetry.json`);
    if (!response.ok) {
        throw new Error('Network response was not ok');
    }
    const data: PoetryOrNoetryRound[] = await response.json();
    return data;
};