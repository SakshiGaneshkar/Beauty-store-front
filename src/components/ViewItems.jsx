import { useEffect, useState } from "react"
import axiosInstance from "../utils/axiosInstance"
import { useNavigate } from "react-router-dom"
import "./style.css"

export default function ViewItems() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [successMsg, setSuccessMsg] = useState("")
  const [errorMsg, setErrorMsg] = useState("")
  const navigate = useNavigate()

  const fetchItems = async () => {
    try {
      const res = await axiosInstance.get("/products/get-items")
      if (Array.isArray(res.data)) {
        setItems(res.data)
      } else {
        setItems([])
        setErrorMsg(res.data.message || "Failed to load items")
      }
      setLoading(false)
    } catch (err) {
      setItems([])
      setLoading(false)
      setErrorMsg("Failed to load items")
      console.error(err)
    }
  }

  useEffect(() => { fetchItems() }, [])

  const handleEdit = (id) => navigate(`/dashboard/edit-item/${id}`)

  const handleDelete = async (id) => {
    try {
      const res = await axiosInstance.delete(`/products/delete-item/${id}`)


      if (res.data.status) {
        setSuccessMsg("Item deleted successfully!")
        fetchItems()
        setTimeout(() => setSuccessMsg(""), 3000)
      } else {
        setErrorMsg(res.data.message || "Failed to delete item")
        setTimeout(() => setErrorMsg(""), 3000)
      }
    } catch (err) {
      console.error(err)
      setErrorMsg("Failed to delete item")
      setTimeout(() => setErrorMsg(""), 3000)
    }
  }

  if (loading) return <div className="loading">Loading items...</div>

  return (
    <div className="view-items-container">
      <h2>My Shopping Items</h2>

      {successMsg && <div className="success-msg">{successMsg}</div>}
      {errorMsg && <div className="error-msg">{errorMsg}</div>}

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Price</th>
              <th>Category</th>
              <th>Brand</th>
              <th>Stock</th>
              <th>Edit</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>
            {items.length === 0 ? (
              <tr>
                <td colSpan="7" className="no-data">
                  <p>No items found.</p>
                  <button onClick={() => navigate("/dashboard/add-item")}>Add Item</button>
                </td>
              </tr>
            ) : (
              items.map(i => (
                <tr key={i._id}>
                  <td>{i.name}</td>
                  <td>{i.price}</td>
                  <td>{i.category}</td>
                  <td>{i.brand}</td>
                  <td>{i.stock}</td>
                  <td><button className="edit-btn" onClick={() => handleEdit(i._id)}>Edit</button></td>
                  <td><button className="delete-btn" onClick={() => handleDelete(i._id)}>Delete</button></td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
