"use client";

import { useState } from "react";
import { student, initialCourses, MAX_CREDITS, MAX_SEATS } from "../data";


function CourseCard({
    code,
    name,
    credits,
    prereq,
    enrolled,
}:
{
    code: string;
    name: string;
    credits: number;
    prereq: string[];
    enrolled: number;
})

{
    return (
        <div>
            <h3 className="text-lg font-bold">{code}: {name}</h3>
            <p>Credits: {credits}</p>
            <p>Prerequisites: {prereq.join(", ") || "None"}</p>
            <p>Enrolled: {enrolled}/{MAX_SEATS}</p>
        </div>
    )
}

export default function Register(){
    return (
        <div>
            <h1 className="text-2xl font-bold">Register for Courses</h1>
            {initialCourses.map((course) => (
                <CourseCard
                    key={course.code}
                    code={course.code}
                    name={course.name}
                    credits={course.credits}
                    prereq={course.prereq}
                    enrolled={course.enrolled}
                />
            ))}
        </div>
    )

}