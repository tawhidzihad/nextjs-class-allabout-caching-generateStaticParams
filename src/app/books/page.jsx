import BooksCard from "@/components/BooksCard";

const BooksPage = async () => {
	const res = await fetch("http://localhost:4000/books", {cache: "no-store"}) 
   const bookData = await res.json()
   
   return (
		<div className="mx-5">
			<h1>Total Books: {bookData.length}</h1>
         <div className="grid grid-cols-3 gap-3">
            {bookData.map((book, i) => <BooksCard key={i} book={book}></BooksCard>)}
         </div>
		</div>
	);
};

export default BooksPage;
