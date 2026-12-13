import Link from "next/link";
import { student, MAX_CREDITS, MAX_SEATS, initialCourses } from "../data";
export default function HomePage() {
    return(
        <main>
            <h1>AIUB COURSE REGISTRATION</h1>
            <h2>Student information</h2>
            <p>ID: {student.id}</p>
            <p>Name: {student.name}</p>
            <p>Completed Courses: {student.completed.join(", ")}</p>
            <p>Maximum Credits: {MAX_CREDITS}</p>
            <p>Maximum Seats: {MAX_SEATS}</p>
        </main>
    );
}