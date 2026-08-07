import LoginForm from "@/app/(auth)/login/_components/LoginForm";
import LoginHero from "@/app/(auth)/login/_components/LoginHero";
import LoginHeader from "@/components/headers/LoginHeader";

const SignInPage = () => {
  return (
    <div className=" min-h-screen w-full bg-[#FFFFFF] flex flex-col justify-between relative overflow-hidden">

      
          <LoginHeader/>
        
     
      
      <main className="w-full min-h-screen grid grid-cols-1 lg:grid-cols-12 relative">
        
        <div className="lg:col-span-5 xl:col-span-5 flex flex-col justify-center items-center px-6 lg:px-16 pt-32 lg:pt-0 min-h-screen">
          <LoginForm />
        </div>

        
        <div className="hidden lg:block absolute top-0 right-0 h-[872px] w-[862px] z-0">
          <LoginHero />
        </div>
      </main>
    </div>
  );
};

export default SignInPage;