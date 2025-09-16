
import Marquee from 'react-fast-marquee';
const LatestNews = () => {
    const newsItems = [
        '📰 Breaking: Tech stocks surge in afternoon trading',
        '🌍 Global summit on AI begins in Geneva',
        '🚀 NASA confirms successful landing of lunar rover',
        '📱 Apple to unveil iPhone 16 next month',
        '🏏 Bangladesh defeats India in thrilling last-over chase',
    ];
    return (
        <div className="flex gap-2 items-center">
            <p className="bg-red-600 rounded  text-white px-6 py-3">Latest</p>
            <div className="bg-blue-100 border-t border-b border-blue-300 py-2">
                <Marquee pauseOnHover={true} speed={60} gradient={false}>
                    {newsItems.map((item, index) => (
                        <span key={index} className="mx-6 text-blue-800 font-medium">
                            {item}
                        </span>
                    ))}
                </Marquee>
            </div>
        </div>
    );
};

export default LatestNews;