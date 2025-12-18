
export default function SignupSection() {
  return (
    <section className="sign-up h-[70vh]  md:h-[80vh] center-flex">
    <div className="max-w-[1200px] mx-auto px-[20px]">
      <div className="bg-white p-[30px] inline-block text-left rounded-[10px]">
        <form className="flex flex-col gap-5">
          <h3 className="uppercase font-bold text-3xl">Sign Up </h3>
          <div className="flex flex-col gap-2">
            <label className="font-medium" htmlFor="email">Email Address</label>
            <input className="input-default" id="email" type="email" placeholder="Email Address"/>
          </div>
          <div className="flex flex-col gap-2">
            <label className="font-medium" htmlFor="password">Password</label>
            <input className="input-default" id="password" type="password" placeholder="Password"/>
          </div>

          <div className="flex gap-4 items-center">
            <input type="submit" className="btn btn-primary" value="Sign up"/>
            <a href="#" className="font-bold uppercase ">Login</a>
          </div>
        </form>

        <div className="mt-3">
        <input className="text-[15px] font-bold mx-2 p-2 w-4 h-4" type="checkbox" id="terms-conditions" name="terms-conditions"/>
          <label htmlFor="terms-conditions" className="text-[13px]h">By clicking on Sign up, you agree to Membership Agreement *
          </label>
       
        </div>
      </div>
    </div>
  </section>
  )
}
