import { Brain, Network, Shield } from 'lucide-react';

const WhyChooseUs = () => {
    const features = [
        {
            icon: Brain,
            title: "ADAPTIVE INTELLIGENCE",
            description: "AI powered paths adjust to your pace, bending to your weak areas."
        },
        {
            icon: Network,
            title: "REAL-WORLD BLUEPRINTS",
            description: "with intricate paths, enterprise, Jencel case studies."
        },
        {
            icon: Shield,
            title: "COMMUNITY OF ACHIEVERS",
            description: "Contest, rallicons and grow a glazed network ed for top-tier engineers."
        }
    ];
    return (
        <div className="text-white min-h-screen flex items-center justify-center p-2">
            <div className="max-w-7xl w-full">
                <div className="mb-16">
                    <h2 className="text-5xl font-light tracking-wider mb-2">
                        WHY CHOOSE BackendZone?
                    </h2>
                    <div className="w-32 h-px bg-white mt-4"></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="group relative bg-gradient-to-br from-zinc-900 to-black border border-zinc-800 p-10 transition-all duration-500 hover:border-white hover:shadow-2xl hover:shadow-white/5"
                        >
                            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-white opacity-20 group-hover:opacity-100 transition-opacity duration-500"></div>
                            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-white opacity-20 group-hover:opacity-100 transition-opacity duration-500"></div>

                            <div className="mb-8 relative">
                                <div className="w-20 h-20 border-2 border-white flex items-center justify-center group-hover:bg-white transition-all duration-500">
                                    <feature.icon
                                        className="w-10 h-10 text-white group-hover:text-black transition-colors duration-500"
                                        strokeWidth={1.5}
                                    />
                                </div>
                            </div>
                            <div>
                                <h3 className="text-xl font-light tracking-widest mb-6 leading-tight">
                                    {feature.title}
                                </h3>
                                <p className="text-gray-400 text-sm leading-relaxed font-light tracking-wide">
                                    {feature.description}
                                </p>
                            </div>
                            <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-30 transition-opacity duration-500"></div>
                        </div>
                    ))}
                </div>
                <div className="mt-20 flex justify-center">
                    <div className="flex gap-2">
                        <div className="w-2 h-2 bg-white"></div>
                        <div className="w-2 h-2 bg-white opacity-50"></div>
                        <div className="w-2 h-2 bg-white opacity-25"></div>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default WhyChooseUs;