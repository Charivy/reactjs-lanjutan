import { useEffect, useState } from "react";
import { deleteGenre, getGenres } from "../../../_services/genres"; // Pastikan service tersedia
import { Link } from "react-router-dom";

export default function AdminGenres() {
  const [genres, setGenres] = useState([]);
  const [openDropdownId, setOpenDropdownId] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const genresData = await getGenres();
      setGenres(genresData);
    };
    fetchData();
  }, []);

  const toggleDropDown = (id) => {
    setOpenDropdownId(openDropdownId === id ? null : id);
  };

    const handleDelete = async(id) => {
      const confirmDelete = window.confirm("Are you sure want to delete this genre?")
      
      if(confirmDelete) {
        await deleteGenre(id)
        setGenres(genres.filter((genre) => genre.id !== id))
      }
    }

  return (
    <>
      <section className="bg-gray-50 dark:bg-gray-900 p-3 sm:p-5">
        <div className="bg-white dark:bg-gray-800 relative shadow-md sm:rounded-lg overflow-hidden min-h-screen flex-grow">
          <div className="flex flex-col md:flex-row items-center justify-between p-4">
            <div className="w-full md:w-1/2">
              <h2 className="text-xl font-bold dark:text-white">Genres Management</h2>
            </div>
            <div className="w-full md:w-auto flex justify-end">
              <Link
                to={"/admin/genres/create"}
                className="flex items-center justify-center text-white bg-indigo-700 hover:bg-indigo-800 font-medium rounded-lg text-sm px-4 py-2"
              >
                Add Genre
              </Link>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
              <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                <tr>
                  <th scope="col" className="px-4 py-3">Genre Name</th>
                  <th scope="col" className="px-4 py-3">Description</th>
                  <th scope="col" className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {genres.length > 0 ? (
                  genres.map((genre) => (
                    <tr key={genre.id} className="border-b dark:border-gray-700">
                      <th scope="row" className="px-4 py-3 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                        {genre.name}
                      </th>
                      <td className="px-4 py-3">{genre.description}</td>
                      <td className="px-4 py-3 flex items-center justify-end relative">
                        <button
                          onClick={() => toggleDropDown(genre.id)}
                          className="inline-flex items-center p-0.5 text-sm font-medium text-gray-500 hover:text-gray-800 rounded-lg"
                        >
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zM12 10a2 2 0 11-4 0 2 2 0 014 0zM16 12a2 2 0 100-4 2 2 0 000 4z" /></svg>
                        </button>
                        {openDropdownId === genre.id && (
                          <div className="absolute right-0 mt-2 z-10 w-44 bg-white rounded shadow dark:bg-gray-700" style={{ top: "100%" }}>
                            <ul className="py-1 text-sm text-gray-700 dark:text-gray-200">
                              <li>
                                <Link to={`/admin/genres/edit/${genre.id}`} className="block py-2 px-4 hover:bg-gray-100 dark:hover:bg-gray-600">
                                  Edit
                                </Link>
                              </li>
                            </ul>
                            <div className="py-1">
                              <button onClick={() => handleDelete(genre.id)} className="w-full text-left block py-2 px-4 text-sm text-red-600 hover:bg-gray-100 dark:hover:bg-gray-600">
                              Delete
                            </button>
                            </div>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr><td colSpan="3" className="text-center py-4">No genres found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}