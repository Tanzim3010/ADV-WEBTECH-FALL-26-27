//this is our main page

import Link from "next/link";

export default function HomePage()
{
  return(
    <main>
      <h1>
        this is our main page
      </h1>
      <p>
        this is our homepage
      </p>
      <Link href= "/contact"> Go to contact page </Link>
      <br/>
      <Link href = "/about">Go to about page</Link>
      <br/>
      <Link href = "/react-basics">Go to react basics </Link>
    </main>
  );
}