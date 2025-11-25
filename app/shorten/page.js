"use client"
import Link from 'next/link'
import React, { useState } from 'react'

const Shorten = () => {
    const [url, seturl] = useState("")
    const [shorturl, setshorturl] = useState("")
    const [generated, setGenerated] = useState("")

    const generate = () => {
        const raw = JSON.stringify({
            url: url,
            shorturl: shorturl
        });

        fetch("/api/generate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: raw,
        })
            .then((res) => res.json())
            .then((data) => {
                if (data.success) {
                    setGenerated(`${window.location.origin}/${shorturl}`);
                    seturl("");
                    setshorturl("");
                    alert("Short URL Generated!");
                } else {
                    alert(data.error);
                }
            })
            .catch(console.error);
    }

    return (
        <div className='mx-auto max-w-lg bg-purple-100 my-16 p-8 rounded-lg flex flex-col gap-4'>
            <h1 className='font-bold text-2xl'>Generate your short URLs</h1>

            <input type="text"
                value={url}
                className='px-4 py-2 focus:outline-purple-600 rounded-md'
                placeholder='Enter your URL'
                onChange={(e) => seturl(e.target.value)} />

            <input type="text"
                value={shorturl}
                className='px-4 py-2 focus:outline-purple-600 rounded-md'
                placeholder='Enter your preferred short URL text'
                onChange={(e) => setshorturl(e.target.value)} />

            <button
                onClick={generate}
                className='bg-purple-500 rounded-lg shadow-lg p-3 py-1 my-3 font-bold text-white'>
                Generate
            </button>

            {generated && (
                <>
                    <span className='font-bold text-lg'>Your Link </span>
                    <code>
                        <Link target="_blank" href={generated}>{generated}</Link>
                    </code>
                </>
            )}
        </div>
    )
}

export default Shorten
