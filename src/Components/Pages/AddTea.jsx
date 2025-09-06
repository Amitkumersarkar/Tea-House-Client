import { NavLink } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import Swal from 'sweetalert2'
const AddTea = () => {
    const handleSubmit = (e) => {
        e.preventDefault();
        const form = e.target;

        const newTea = {
            name: form.name.value,
            supplier: form.supplier.value,
            category: form.category.value,
            photo: form.photo.value,
            chef: form.chef.value,
            taste: form.taste.value,
            quantity: form.quantity.value,
            details: form.details.value,
        };

        console.log(newTea);

        //step 01 : send data into server
        fetch('http://localhost:2200/tea', {
            method: "POST",
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(newTea)
        })
            .then(res => res.json())
            .then(data => {
                console.log(data)
                if (data.insertedId) {
                    Swal.fire({
                        title: 'Success',
                        text: 'Coffee Added Successfully',
                        icon: 'Success',
                        confirmButtonText: 'Cool'
                    })
                }

            })
    }
    return (
        <div className="bg-[#FDF9F4] min-h-screen flex flex-col items-center p-5">

            <NavLink to='/'>
                <button className="btn btn-ghost text-xl bg-transparent text-cyan-600 mb-8 flex items-center gap-2" style={{ fontFamily: "Rancho, cursive" }}><FaArrowLeft /> Back to Home</button>
            </NavLink>
            {/* Heading & Description */}
            <div className="text-center max-w-2xl mb-10">
                <h1
                    className="text-4xl text-[#374151] font-semibold mb-4"
                    style={{ fontFamily: "Rancho, cursive" }}
                >
                    Add New Tea
                </h1>
                <p className=" text-[#1B1A1AB2]">
                    This is a great option if your tea has a unique backstory, is sourced from a special location, or is part of a specific cultural tradition. This approach builds a deeper connection with the customer and adds a sense of authenticity.
                </p>
            </div>
            {/* Form */}
            <form
                onSubmit={handleSubmit}
                className="w-full max-w-4xl bg-white p-8 rounded-lg shadow-md"
            >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Left Column */}
                    <div className="flex flex-col gap-4">
                        <div>
                            <label className="label text-cyan-500 font-semibold">Tea Name</label>
                            <input
                                name="name"
                                type="text"
                                placeholder="Enter tea name"
                                className="input input-bordered bg-gray-200 text-black w-full"
                            />
                        </div>

                        <div>
                            <label className="label text-cyan-500 font-semibold">Supplier</label>
                            <input
                                name="supplier"
                                type="text"
                                placeholder="Enter tea supplier"
                                className="input input-bordered bg-gray-200 text-black w-full"
                            />
                        </div>

                        <div>
                            <label className="label text-cyan-500 font-semibold">Category</label>
                            <input
                                name="category"
                                type="text"
                                placeholder="Enter tea category"
                                className="input input-bordered bg-gray-200 text-black w-full"
                            />
                        </div>

                        <div>
                            <label className="label text-cyan-500 font-semibold">Photo</label>
                            <input
                                name="photo"
                                type="text"
                                placeholder="Enter photo URL"
                                className="input input-bordered bg-gray-200 text-black w-full"
                            />
                        </div>
                    </div>

                    {/* Right Column */}
                    <div className="flex flex-col gap-4">
                        <div>
                            <label className="label text-cyan-500 font-semibold">Chef</label>
                            <input
                                name="chef"
                                type="text"
                                placeholder="Enter tea chef"
                                className="input input-bordered bg-gray-200 text-black w-full"
                            />
                        </div>

                        <div>
                            <label className="label text-cyan-500 font-semibold">Taste</label>
                            <input
                                name="taste"
                                type="text"
                                placeholder="Enter tea taste"
                                className="input input-bordered bg-gray-200 text-black w-full"
                            />
                        </div>

                        <div>
                            <label className="label text-cyan-500 font-semibold">Quantity</label>
                            <input
                                name="quantity"
                                type="text"
                                placeholder="Enter tea quantity"
                                className="input input-bordered bg-gray-200 text-black w-full"
                            />
                        </div>

                        <div>
                            <label className="label text-cyan-500 font-semibold">Details</label>
                            <input
                                name="details"
                                type="text"
                                placeholder="Enter tea details"
                                className="input input-bordered bg-gray-200 text-black w-full"
                            />
                        </div>
                    </div>
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    className="mt-6 w-full py-3 bg-[#D2B48C] text-[#331A15] text-xl font-semibold rounded-md hover:bg-[#c9a77b] transition-colors"
                    style={{ fontFamily: "Rancho, cursive" }}
                >
                    Add More Tea
                </button>
            </form>

        </div>
    );
};

export default AddTea;