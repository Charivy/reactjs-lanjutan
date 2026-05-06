import { useEffect, useState } from "react";
import { updateAuthor, showAuthor } from "../../../_services/authors";
import { useNavigate, useParams } from "react-router-dom";

export default function AuthorEdit() {
  const {id} = useParams()
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: "",
    bio: "",
    author_photo: null,
    _method: "PUT"
  });

  useEffect(() => {
    const fetchData = async() => {
      const [authorData] = await Promise.all([
        showAuthor(id),
      ]);

      setFormData({
        name: authorData.name,
        bio: authorData.bio,
        author_photo: authorData.author_photo,
        _method: "PUT",
      })
    }

    fetchData();
  }, [id])

  const handleChange = (e) => {
      const { name, value, files } = e.target;
  
      if (name === "author_photo"){
        setFormData({
          ...formData,
          author_photo: files[0],
        });
      } else {
        setFormData({
          ...formData,
          [name]: value,
        });
      }
    };
  
    const handleSubmit = async (e) => {
      e.preventDefault();
      
          try {
            const payload = new FormData();
            
            for (const key in formData) {
              if (key === "author_photo"){
                if(formData.author_photo instanceof File){
                  payload.append("author_photo", formData.author_photo);
                }
              } else {
                  payload.append(key, formData[key]);
                }
            }
      
            await updateAuthor(id, payload);
            navigate("/admin/authors")
          } catch (error) {
            console.log(error);
            alert("Error updating author");
          }
    };

  return (
    <>
      <section className="bg-white dark:bg-gray-900">
        <div className="max-w-2xl px-4 py-8 mx-auto lg:py-16">
          <h2 className="mb-4 text-xl font-bold text-gray-900 dark:text-white">
            Edit Author
          </h2>
          <form onSubmit={handleSubmit}>
            <div className="grid gap-4 mb-4 sm:grid-cols-2 sm:gap-6 sm:mb-5">
              <div className="sm:col-span-2">
                <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                  Author Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-indigo-600 focus:border-indigo-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  placeholder="Writer Full Name"
                  required
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                  Author Photo
                </label>
                <input
                  type="file"
                  name="author_photo"
                  accept="image/*"
                  onChange={handleChange}
                  className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full cursor-pointer dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                  Biography
                </label>
                <textarea
                  name="bio"
                  value={formData.bio}
                  onChange={handleChange}
                  rows="6"
                  className="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  placeholder="Short bio of the author..."
                  required
                ></textarea>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button type="submit" className="text-white bg-indigo-700 hover:bg-indigo-800 font-medium rounded-lg text-sm px-5 py-2.5">
                Update Author
              </button>
              <button
                type="reset"
                className="text-red-600 inline-flex items-center hover:text-white border border-red-600 hover:bg-red-600 focus:ring-4 focus:outline-none focus:ring-red-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:border-red-500 dark:text-red-500 dark:hover:text-white dark:hover:bg-red-600 dark:focus:ring-red-900"
              >
                Reset
              </button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}