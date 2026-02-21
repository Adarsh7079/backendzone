"use client";

interface DSATopSummaryProps {
    easy: { solved: number; total: number };
    medium: { solved: number; total: number };
    hard: { solved: number; total: number };
}
const DSATopSummary = ({ easy, medium, hard }: DSATopSummaryProps) => {
    const solvedProblems =
        easy.solved + medium.solved + hard.solved;
    const totalProblems =
        easy.total + medium.total + hard.total;
    const percentage =
        totalProblems === 0
            ? 0
            : Math.round((solvedProblems / totalProblems) * 100);
    return (
        <div className="w-full rounded-xl border p-4 flex items-center justify-between gap-6">
            <div className="space-y-1">
                <h2 className="text-lg font-semibold">DSA Progress</h2>
                <p className="text-sm text-muted-foreground max-w-md">
                    You’re making steady progress. Keep solving problems to
                    unlock full mastery 🚀
                </p>
            </div>
            <div className="flex items-center gap-8">
                <div className="space-y-2 text-sm w-[160px]">
                    <DifficultyRow
                        label="Easy"
                        color="bg-green-500"
                        solved={easy.solved}
                        total={easy.total}
                    />
                    <DifficultyRow
                        label="Medium"
                        color="bg-yellow-500"
                        solved={medium.solved}
                        total={medium.total}
                    />
                    <DifficultyRow
                        label="Hard"
                        color="bg-red-500"
                        solved={hard.solved}
                        total={hard.total}
                    />
                </div>
                <div className="relative w-20 h-20">
                    <svg className="w-full h-full -rotate-90">
                        <circle
                            cx="40"
                            cy="40"
                            r="34"
                            strokeWidth="6"
                            fill="none"
                            className="stroke-muted"
                        />
                        <circle
                            cx="40"
                            cy="40"
                            r="34"
                            strokeWidth="6"
                            fill="none"
                            strokeDasharray={2 * Math.PI * 34}
                            strokeDashoffset={
                                2 * Math.PI * 34 * (1 - percentage / 100)
                            }
                            className="stroke-green-500 transition-all duration-700"
                        />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-sm font-semibold">
                            {solvedProblems}/{totalProblems}
                        </span>
                        <span className="text-[10px] text-muted-foreground">
                            Solved
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DSATopSummary;

const DifficultyRow = ({
    label,
    solved,
    total,
    color,
}: {
    label: string;
    solved: number;
    total: number;
    color: string;
}) => {
    const percent = total === 0 ? 0 : (solved / total) * 100;

    return (
        <div className="space-y-1">
            <div className="flex justify-between text-xs">
                <span>{label}</span>
                <span className="text-muted-foreground">
                    {solved}/{total}
                </span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
                <div
                    className={`h-full ${color} transition-all duration-700`}
                    style={{ width: `${percent}%` }}
                />
            </div>
        </div>
    );
};
