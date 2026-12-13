import Link from "next/link";
import { student } from "./data";

export default function RegistrationPage() {
    return (
        <main>
            <h1>AIUB COURSE REGISTRATION</h1>
            <h2>Student information</h2>
            <p>ID: {student.id}</p>
            <p>Name: {student.name}</p>
            <p>Completed Courses: {student.completed.join(", ")}</p>
            <Link href="/registration/courses">View Courses</Link>
        </main>
    );
}