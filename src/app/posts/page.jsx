// const getPost = async () => {
//    const res = await fetch("https://jsonplaceholder.typicode.com/posts")
//    return res.json()
// }

// const getPost = async () => {
// 	try {
// 		const res = await fetch("https://jsonplaceholder.typicode.com/posts");
// 		return res.json();
// 	} catch (err) {
// 		console.error(err);
// 		throw err; // optional: চাইলে শুধু throw err না দিয়ে custom message দিতে পারো
// 	}

	//    catch (err) {
	// 	throw new Error("Something went wrong while fetching posts");
	// }

	// catch (err) {
	// 	throw new Error(err,"Faild to fetch data");
	// }
// };

const getPost = async () => {
   const res = await fetch("https://jsonplaceholder.typicode.com/posts")

   if(!res.ok){
      throw new Error("Faild to fetch data")
   }

   return res.json()
}

const page = async () => {
	// const res = await fetch("https://jsonplaceholder.typicode.com/posts")
	// const posts = await res.json()

	const posts = await getPost();

	return (
		<div>
			<h1>Total Post: {posts.length}</h1>
			<h1>Post page</h1>
		</div>
	);
};

export default page;
