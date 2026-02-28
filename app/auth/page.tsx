'use client'
import Input from "@/components/input";
import { useState } from "react";

const Auth = () => {
    const [email, setEmail]=useState('');
    const [name, setName]=useState('');
    const [password, setPassword]=useState('');

    return (
        <div className="h-full w-full relative bg-[url('/tree.png')] bg-cover bg-center bg-no-repeat">
            <div className="bg-black/50 h-full w-full">
                <nav className="px-12 py-5 flex items-center gap-2">
                    <img src="/film-strip.png" alt="logo" className="h-12 opacity-100"/>
                        <span className="text-white text-3xl font-bold tracking-tighter">
                            flexflix
                        </span>
                </nav>
                <div className="flex justify-center">
                    <div className="bg-black/90 px-16 py-16 self-center mt-2 lg:w-2/5 lg:max-w-md rounded-md w-full">
                        <h2 className="text-white text-4xl mb-8 font-semibold">
                            Sign in
                        </h2>
                        <div className="flex flex-col gap-4">
                            <Input
                                label="Username"
                                onChange={(ev:any)=>{setName(ev.target.value)}}
                                id="name"
                                value={name}
                            />
                            <Input
                                label="Email"
                                onChange={(ev:any)=>{setEmail(ev.target.value)}}
                                id="email"
                                type="email"
                                value={email}
                            />
                            <Input
                                label="Password"
                                onChange={(ev:any)=>{setPassword(ev.target.value)}}
                                id="password"
                                value={password}
                            />
                        </div>
                        <button className="bg-red-600 py-3 text-white rounded-md w-full mt-10 hover:bg-red-700 transition">
                            Login
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Auth;