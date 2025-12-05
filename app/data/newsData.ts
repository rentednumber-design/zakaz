export type NewsItem = {
    id: number;
    title: string;
    description: string;
    image_url: string;
};

// Hardcoded news data - edit these directly to change news content
export const newsData: NewsItem[] = [
    {
        id: 1,
        title: "Работы по бетонированию канала «Найман» завершены в Туркестанской области",
        description: "Завершены работы по бетонированию канала в Туркестанской области для улучшения системы орошения.",
        image_url: "/news/news1.jpg"
    },
    {
        id: 2,
        title: "Масштабная очистка около 65 км ирригационных каналов началась в Жетысайском",
        description: "Начаты масштабные работы по очистке ирригационных каналов для повышения эффективности водоснабжения.",
        image_url: "/news/news2.jpg"
    },
    {
        id: 3,
        title: "Систему заключения электронных договоров по подаче поливной воды",
        description: "Внедрена новая электронная система для упрощения процесса заключения договоров на поливную воду.",
        image_url: "/news/news3.jpg"
    }
];

// Helper function to get all news
export function getNewsData(): NewsItem[] {
    return newsData;
}

// Helper function to get latest N news items
export function getLatestNews(limit: number = 3): NewsItem[] {
    return newsData.slice(0, limit);
}
