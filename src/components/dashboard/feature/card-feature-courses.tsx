import { Card, CardTitle } from "@/components/ui/card"
import { MorphyButton } from "@/components/ui/morphy-button"
import Link from "next/link"

type CardFeatureCoursesProps = {
  courseTitle: string
  courseDescription: string
  buttonTag: string
  courseLink: string
}

const CardFeatureCourses = ({
  courseTitle,
  courseDescription,
  buttonTag,
  courseLink,
}: CardFeatureCoursesProps) => {
  return (
    <div className="z-20">
      <Card className="p-5 gap-0 h-[150px] w-[300px] flex justify-between">
        <div>
          <CardTitle className="text-xl font-semibold">{courseTitle}</CardTitle>
          <p className=" mt-1 text-sm text-muted-foreground">{courseDescription}</p>
        </div>
        <MorphyButton className="" >
          <Link href={courseLink}>
            {buttonTag}
          </Link>
        </MorphyButton>
      </Card>
    </div>
  )
}

export default CardFeatureCourses
