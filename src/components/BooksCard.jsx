import Link from "next/link";

const BooksCard = ({ book }) => {
	const { title, author, id } = book;

	return (
		<div className="card bg-primary text-primary-content">
			<div className="card-body">
				<h2 className="card-title">{title}</h2>
				<p>Writter: {author}</p>
				<div className="card-actions justify-end">
					<Link href={`/books/${id}`} className="btn">See Details</Link>
				</div>
			</div>
		</div>
	);
};

export default BooksCard;
