import { Link, NavLink, useLoaderData } from "react-router-dom";
import TeaCard from "./TeaCard";
import { useState } from "react";

const HomePage = () => {
    const teas = useLoaderData();
    const [tea, setTea] = useState(teas);

    return (
        <>
            <div
                className="hero min-h-screen"
                style={{
                    backgroundImage:
                        "url(https://img.daisyui.com/images/stock/photo-1507358522600-9f71e620c44e.webp)",
                }}
            >
                <div className="hero-overlay"></div>
                <div className="hero-content text-neutral-content text-center">
                    <div className="max-w-md">
                        <h1 className="mb-5 text-5xl font-bold">Hello there</h1>
                        <p className="mb-5">
                            Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem
                            quasi. In deleniti eaque aut repudiandae et a id nisi.
                        </p>
                        <NavLink to='/addTea'>
                            <button className="btn btn-primary">Get Started</button>
                        </NavLink>

                    </div>
                </div>
            </div>
            {/* card features */}
            < div className="text-center mt-10 " >
                <p className="text-xl">--- Sip & Savor ---</p>
                <h2 className="text-2xl font-semibold" style={{ fontFamily: "Rancho, cursive" }}>Our Popular Products</h2>
                <div className="p-2" style={{ fontFamily: "Rancho, cursive" }}>
                    <Link to='/addTea'>
                        <button className="btn bg-[#E3B577]">Add More Tea</button>
                    </Link>
                </div>
            </div >
            <div className="w-11/12 mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 py-10 ">
                {tea.map((t) => (
                    <TeaCard key={t._id} teaData={t} tea={tea} setTea={setTea} />
                ))}
            </div>
        </>
    );
};

export default HomePage;