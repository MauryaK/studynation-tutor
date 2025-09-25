import YearsExpComponent from "@/components/sevenexp";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";

export default function Home() {
  return (

    <>
      <div className="banner h-screen w-screen relative flex flex-col items-center justify-center">
        <div className="container px-5">
          <div className="banner-content">
            <div className="shade absolute top-0 right-0"><Image width="466" height="1093" src="/assets/images/ecl1.png" alt="shade" /></div>
            <div className=" absolute right-0 top-0 bottom-0 w-[45%] flex flex-col items-center justify-center"><Image src="/assets/images/img1_.png" width={"1000"} height={"559"} alt="Banner" /></div>
            <div className="content w-1/2 px-16">
              <h1 className="text-6xl font-bold mb-2.5">Highly <span className="text-blue-700">Trusted</span></h1>
              <h1 className="text-6xl font-bold mb-5">Tutorial Services</h1>
              <p className="text-gray-600 text-3xl font-medium w-[480px]">Experience tutor, No worries to change tutor again and again</p>

              <div className="w-[480px] mt-10">
                <form action="">
                  <div className="relative  mb-2">
                    <Input type="text" className="h-[45px]" placeholder="Enter Your Class" />
                    <Button className="bg-blue-500 absolute right-0 top-0 bottom-0 h-[45px]">Find Now</Button>
                  </div>
                  <p>Get a <a href="#" className="text-blue-500">Free Trail Class</a> with best tutor of your choice!</p>

                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
      <YearsExpComponent />
    </>
  );
}
