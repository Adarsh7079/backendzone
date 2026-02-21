import { MorphyButton } from "@/components/ui/morphy-button";
import Link from "next/link";

const Hero = () => {
    return (
        <div className=" grid grid-cols-2">
            <div className="">
                <div>
                    ONE STOP Learning Platform For TECH Interviews
                </div>
                <div>
                    Learn DSA, System Design, and Core CS Subjects with personalised roadmaps, expert videos, and practice built for results.
                </div>
                <div>
                    <Link href="/features">
                    <MorphyButton size="lg">
                        Get Started
                    </MorphyButton>
                    </Link>
                </div>
            </div>
            <div className="">
                second card
            </div>
        </div>
    )
}

export default Hero
