import React from 'react'

const Home = () => {
    const data = [
        {
            id: 1,
            title: "Learning Prisma ORM",
            desc: "Prisma ORM simplifies database management in Node.js applications by providing an easy and type-safe way to interact with PostgreSQL, MySQL, and other databases. It reduces the complexity of writing raw SQL queries and improves developer productivity significantly."
        },
        {
            id: 2,
            title: "React Basics",
            desc: "React is a JavaScript library used for building user interfaces through reusable components. It helps developers create fast and interactive web applications while maintaining clean and organized code structures for scalable frontend development."
        },
        {
            id: 3,
            title: "Understanding Tailwind CSS",
            desc: "Tailwind CSS is a utility-first CSS framework that allows developers to build responsive and modern user interfaces quickly. Instead of writing custom CSS repeatedly, developers can use predefined utility classes directly inside HTML or JSX."
        },
        {
            id: 4,
            title: "Node.js Authentication",
            desc: "Authentication in Node.js applications is commonly implemented using JWT tokens and password hashing libraries like bcrypt. This ensures secure login systems where user credentials are safely stored and verified before granting access."
        },
        {
            id: 5,
            title: "Express Routing",
            desc: "Express routing helps organize backend APIs by separating different request handlers into clean and maintainable routes. It improves project structure and allows developers to handle CRUD operations efficiently in large applications."
        },
        {
            id: 6,
            title: "MongoDB vs PostgreSQL",
            desc: "MongoDB is a NoSQL database that stores flexible JSON-like documents, whereas PostgreSQL is a relational database that uses structured tables and relationships. Both databases are powerful but serve different use cases depending on application requirements."
        },
        {
            id: 7,
            title: "Frontend Development",
            desc: "Frontend development focuses on creating visually appealing and user-friendly interfaces that users interact with directly. Technologies like HTML, CSS, JavaScript, React, and Tailwind CSS are commonly used in frontend applications."
        },
        {
            id: 8,
            title: "REST API Design",
            desc: "REST APIs follow standard HTTP methods such as GET, POST, PUT, and DELETE to perform operations between client and server. Proper REST API design ensures scalability, maintainability, and efficient communication in modern applications."
        },
        {
            id: 9,
            title: "React Router",
            desc: "React Router enables navigation between different pages in React applications without refreshing the browser. It supports dynamic routing, nested routes, protected routes, and navigation features essential for single-page applications."
        },
        {
            id: 10,
            title: "Learning TypeScript",
            desc: "TypeScript is a superset of JavaScript that adds static typing and better tooling support. It helps developers catch errors during development and improves code maintainability in large-scale frontend and backend applications."
        },
        {
            id: 11,
            title: "Database Relations",
            desc: "Database relations connect multiple tables using foreign keys to maintain structured and organized data. One-to-one, one-to-many, and many-to-many relationships are commonly used in relational database management systems."
        },
        {
            id: 12,
            title: "Prisma Relations",
            desc: "Prisma relations simplify handling related database records by providing an intuitive API for connecting models. Features like include and connect work similarly to MongoDB populate but are optimized for SQL databases."
        },
        {
            id: 13,
            title: "Responsive Design",
            desc: "Responsive web design ensures that websites adapt properly to different screen sizes such as mobile phones, tablets, and desktops. Modern CSS frameworks like Tailwind CSS make responsive design implementation much easier."
        },
        {
            id: 14,
            title: "Authentication Flow",
            desc: "Authentication flow typically includes user registration, login, token generation, token verification, and protected routes. Proper authentication ensures application security and restricts unauthorized access to sensitive resources."
        },
        {
            id: 15,
            title: "Async Await in JavaScript",
            desc: "Async await simplifies asynchronous programming in JavaScript by making asynchronous code appear synchronous. It improves readability and reduces callback nesting commonly found in traditional promise-based implementations."
        },
        {
            id: 16,
            title: "CSS Flexbox",
            desc: "Flexbox is a CSS layout module designed to align and distribute items efficiently inside containers. It makes horizontal and vertical alignment easier and is widely used in modern responsive web application layouts."
        },
        {
            id: 17,
            title: "Building APIs",
            desc: "Backend APIs act as a bridge between frontend applications and databases. APIs handle data validation, authentication, business logic, and database communication to provide secure and scalable application functionality."
        },
        {
            id: 18,
            title: "Learning SQL",
            desc: "SQL is the standard language used for querying and managing relational databases. Developers use SQL to create tables, insert records, update data, delete records, and perform complex queries efficiently."
        },
        {
            id: 19,
            title: "React Hooks",
            desc: "React Hooks allow developers to manage state and lifecycle features inside functional components. Hooks like useState, useEffect, useRef, and useCallback simplify React development and reduce boilerplate code."
        },
        {
            id: 20,
            title: "Full Stack Development",
            desc: "Full stack development involves working on both frontend and backend parts of an application. Full stack developers commonly use technologies like React, Node.js, Express, Prisma, and PostgreSQL to build complete web applications."
        }
    ];
    return (
        <div className='flex items-start'>
            <div className='sticky top-20 flex flex-col bg-slate-200 w-auto h-auto m-10 rounded-md py-8 px-10'>
                <p className='text-center text-xl font-semibold'>Create Post</p>
                <div className='flex flex-col mt-4'>
                    <label htmlFor="" className='font-semibold'>Title</label>
                    <input type='text' placeholder='Enter title' className='mt-3 border border-1 border-black focus:border-orange-500 focus:outline-none rounded-md px-4 py-2' />
                    <label htmlFor="" className='font-semibold mt-4'>Description</label>
                    <textarea
                        placeholder='Enter description'
                        className='mt-3 border border-black focus:border-orange-500 focus:outline-none rounded-md px-4 py-2 w-full h-32 resize-none'
                    ></textarea>
                    <button type='submit' className='bg-orange-500 font-semibold text-white mt-6 px-4 py-2 rounded-md'>Submit</button>
                </div>
            </div>
            <div className='grid grid-cols-3 gap-5 pr-10 mt-5'>
                {data.map((item) => {
                    return (
                        <div key={item.id} className='bg-slate-200 w-[300px] p-5 rounded-md m-5'>
                            <p className='text-xl font-bold text-black'>{item?.title}</p>
                            <p className='mt-3 text-slate-900'>{item?.desc}</p>
                            <div className='flex items-center justify-around mt-5'>
                                <button className='bg-blue-500 px-8 py-2 rounded-md text-white font-semibold cursor-pointer'>Edit</button>
                                <button className='bg-red-500 px-8 py-2 rounded-md text-white font-semibold cursor-pointer'>Delete</button>
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default Home