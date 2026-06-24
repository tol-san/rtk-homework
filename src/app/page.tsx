import ButtonComponent from "@/components/ui/ButtonComponent";
import GetCountComponent from "@/components/ui/GetCountComponent";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";


export default function Home() {
  return (

    <div>
      <ButtonComponent />
      <GetCountComponent />
        <Link href={"/login"}>Login</Link>
    </div>

  )
  //  <Card className="max-w-sm">
  //       <CardHeader>
  //         <CardTitle>Project Overview</CardTitle>
  //         <CardDescription>
  //           Track progress and recent activity for your Next.js app.
  //         </CardDescription>
  //       </CardHeader>
  //       <CardContent>
  //         Your design system is ready. Start building your next component.
  //       </CardContent>
  //     </Card>
  //   );
}
