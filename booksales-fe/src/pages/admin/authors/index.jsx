import { useEffect, useState } from "react";
import { deleteAuthor, getAuthors } from "../../../_services/authors"; // Pastikan service tersedia
import { Link } from "react-router-dom";

export default function AdminAuthors() {
  const [authors, setAuthors] = useState([]);
  const [openDropdownId, setOpenDropdownId] = useState(null);

  useEffect(() => {
    const fetchData = async() => {
      const authorsData = await getAuthors();
      setAuthors(authorsData);
    };
    fetchData();
  }, []);

  const toggleDropDown = (id) => {
    setOpenDropdownId(openDropdownId === id ? null : id);
  };

    const handleDelete = async(id) => {
      const confirmDelete = window.confirm("Are you sure want to delete this author's data?")
      
      if(confirmDelete) {
        await deleteAuthor(id)
        setAuthors(authors.filter((author) => author.id !== id))
      }
    }

  return (
    <>
      <section className="bg-gray-50 dark:bg-gray-900 p-3 sm:p-5">
          <div className="bg-white dark:bg-gray-800 relative shadow-md sm:rounded-lg overflow-hidden min-h-screen flex-grow">
            <div className="flex flex-col md:flex-row items-center justify-between space-y-3 md:space-y-0 md:space-x-4 p-4">
              <div className="w-full md:w-1/2">
                <form className="flex items-center">
                  <div className="relative w-full">
                    <input
                      type="text"
                      className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
                      placeholder="Search Author"
                    />
                  </div>
                </form>
              </div>
              <div className="w-full md:w-auto flex flex-col md:flex-row space-y-2 md:space-y-0 items-stretch md:items-center justify-end md:space-x-3 flex-shrink-0">
                <Link to={"/admin/authors/create"} className="flex items-center justify-center text-white bg-indigo-700 hover:bg-indigo-800 font-medium rounded-lg text-sm px-4 py-2">
                  Add Author
                </Link>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                  <tr>
                    <th scope="col" className="px-4 py-3">Photo</th>
                    <th scope="col" className="px-4 py-3">Name</th>
                    <th scope="col" className="px-4 py-3">Bio</th>
                    <th scope="col" className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  { authors.length > 0 ? 
                  authors.map((author) => (
                  <tr key={author.id} className="border-b dark:border-gray-700">
                    <td className="px-4 py-3">{ author.author_photo }</td>
                    <th scope="row" className="px-4 py-3 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                      { author.name }
                    </th>
                    <td className="px-4 py-3 truncate max-w-xs">{ author.bio }</td>
                    <td className="px-4 py-3 flex items-center justify-end relative">
                      <button
                        onClick={() => toggleDropDown(author.id)}
                        className="inline-flex items-center p-0.5 text-sm font-medium text-gray-500 hover:text-gray-800 rounded-lg"
                      >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zM12 10a2 2 0 11-4 0 2 2 0 014 0zM16 12a2 2 0 100-4 2 2 0 000 4z" /></svg>
                      </button>
                      {openDropdownId === author.id && (
                      <div className="absolute right-0 mt-2 z-10 w-44 bg-white rounded shadow dark:bg-gray-700" style={{ top: "100%" }}>
                        <ul className="py-1 text-sm text-gray-700 dark:text-gray-200">
                          <li>
                            <Link to={`/admin/authors/edit/${author.id}`} className="block py-2 px-4 hover:bg-gray-100 dark:hover:bg-gray-600">
                              Edit
                            </Link>
                          </li>
                        </ul>
                        <div className="py-1">
                          <button onClick={() => handleDelete(author.id)} className="w-full text-left block py-2 px-4 text-sm text-red-600 hover:bg-gray-100 dark:hover:bg-gray-600">
                            Delete
                          </button>
                        </div>
                      </div>
                      )}
                    </td>
                  </tr>
                  )) : (
                    <tr><td colSpan="4" className="text-center py-4">No authors found.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
      </section>
    </>
  );
}