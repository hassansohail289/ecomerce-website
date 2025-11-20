import React from 'react'
import Heading from '../Heading/Heading'
import { TbCircleNumber1Filled, TbCircleNumber2Filled, TbCircleNumber3Filled, TbCircleNumber4Filled } from "react-icons/tb";
import { PiFactory, PiPlant, PiTruck } from "react-icons/pi";
import { SlBadge } from "react-icons/sl";

const Process = () => {
    const steps = [
        {
            id: 1,
            number: <TbCircleNumber1Filled />,
            title: 'Sourcing',
            para: 'It is a long established fact that a reader',
            icon: <PiPlant />,
        },
        {
            id: 2,
            number: <TbCircleNumber2Filled />,
            title: 'Manufacturing',
            para: 'It is a long established fact that a reader',
            icon: <PiFactory />,
        },
        {
            id: 3,
            number: <TbCircleNumber3Filled />,
            title: 'Quality control',
            para: 'It is a long established fact that a reader',
            icon: <SlBadge />
        },
        {
            id: 4,
            number: <TbCircleNumber4Filled />,
            title: 'Logistics',
            para: 'It is a long established fact that a reader',
            icon: <PiTruck />,
        },
    ];

    const renderSteps = steps.map(item => (
        <div 
            key={item.id}
            className={`flex-1 flex flex-col items-center ${item.id === 2 || item.id === 4 ? 'md:-mt-30' : 'mt-0'}`}
        >
            <span className='flex justify-center w-18 h-18 items-center text-8xl rounded-full bg-zinc-800 text-white outline-[3px] outline-offset-7 outline-zinc-800 outline-dotted'>
                {item.number}
            </span>
            <div className="step-details text-center mt-5">
                <div className="step-icon flex justify-center">
                    <span className='flex justify-center bg-linear-to-b from-orange-400 to-orange-500 text-white rounded-full text-3xl w-15 h-15 items-center'>
                        {item.icon}
                    </span>
                </div>
                <div className="step-content flex-1 mt-4">
                    <h4 className='text-zinc-800 text-2xl font-bold'>{item.title}</h4>
                    <p className='text-zinc-600 mt-2'>{item.para}</p>
                </div>
            </div>
        </div>
    ));

    return (
        <section>
            <div className="max-w-[1400px] mx-auto px-10 py-20">
                <div className="mr-auto w-fit">
                    <Heading highlight="Our " Heading="Process" />
                </div>
                <div className="steps-container flex md:mt-20 mt-10 gap-10 flex-wrap items-start justify-center pt-10">
                    {renderSteps}
                </div>
            </div>
        </section>
    );
}

export default Process;
