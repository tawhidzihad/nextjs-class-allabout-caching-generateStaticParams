export const generateStaticParams = async () => {
	const res = await fetch("http://localhost:4000/books");
	const books = await res.json();

	return books.slice(0, 3).map((book) => ({ bookId: book.id }));
	// they return: array of object like: [ {bookId: "1"}, {bookId: "2"}, .... ]
};

const BookDetailsPage = async ({ params }) => {
	const { bookId } = await params;

	console.log(await generateStaticParams());

	const res = await fetch(`http://localhost:4000/books/${bookId}`); 
	const { author, title, price, category, stock, language, pages } =
		await res.json();

	return (
		<div>
			<div className="card bg-accent-content text-primary-content">
				<div className="card-body">
					<h1 className="text-3xl">
						Book Details Of Book Number {bookId}
					</h1>
					<h2 className="card-title">Book Name{title}</h2>
					<p>Writter Name: {author}</p>
					<p>Book Price: {price}</p>
					<p>Book Category: {category}</p>
					<p>Total in stock: {stock}</p>
					<p>Book Language: {language}</p>
					<p>Number of pages: {pages}</p>
				</div>
			</div>
		</div>
	);
};

export default BookDetailsPage;
