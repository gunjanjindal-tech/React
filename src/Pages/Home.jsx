import React from 'react'
import CardComponent from "../components/Card"
import Header from "../components/Header";
import Footer from "../components/Footer";


export default function Home() {
    return (
        <>
            <Header />
            <h1 className='text-center mt-2' > HomePage</h1>
            <CardComponent />
            <Footer />
        </>
    )
}
