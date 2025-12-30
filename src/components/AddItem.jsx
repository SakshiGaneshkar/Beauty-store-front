import { useForm } from "react-hook-form"
import { useState, useEffect } from "react"
import axiosInstance from "../utils/axiosInstance"
import { useNavigate, useParams } from "react-router-dom"
import "./style.css"

export default function AddItem() {
  const { register, handleSubmit, reset, setValue } = useForm()
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")
  const navigate = useNavigate()
  const { id } = useParams()

  useEffect(() => {
    if (id) {
      axiosInstance.get(`/products/get-items`)
        .then(res => {
          const item = res.data.find(p => p._id === id)
          if (item) {
            setValue("name", item.name)
            setValue("price", item.price)
            setValue("category", item.category)
            setValue("brand", item.brand)
            setValue("stock", item.stock)
          }
        })
        .catch(() => setError("Failed to load item data"))
    }
  }, [id, setValue])

  const onSubmit = async (data) => {
    try {
      let res
      if (id) {
        res = await axiosInstance.put(`/products/update-item/${id}`, data)

      } else {
        res = await axiosInstance.post("/products/add-item", data)
      }

      if (res.data.status) {
        setMessage(res.data.message)
        setError("")
        reset()
        setTimeout(() => navigate("/dashboard/view-items"), 2000)
      } else {
        setError(res.data.message || "Operation failed")
        setMessage("")
      }
    } catch {
      setError("Failed to save item")
      setMessage("")
    }
  }

  return (
    <div className="form-container">
      <h2>{id ? "Edit Item" : "Add New Item"}</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="input-field">
          <label>Item Name</label>
          <input {...register("name")} required placeholder="Enter item name"/>
        </div>
        <div className="input-field">
          <label>Price</label>
          <input {...register("price")} type="number" required placeholder="Enter price"/>
        </div>
        <div className="input-field">
          <label>Category</label>
          <input {...register("category")} required placeholder="Enter category"/>
        </div>
        <div className="input-field">
          <label>Brand</label>
          <input {...register("brand")} required placeholder="Enter brand"/>
        </div>
        <div className="input-field">
          <label>Stock</label>
          <input {...register("stock")} type="number" required placeholder="Enter stock quantity"/>
        </div>

        {message && <p className="success">{message}</p>}
        {error && <p className="error">{error}</p>}

        <div className="button-group">
          <button type="submit">{id ? "Update Item" : "Add Item"}</button>
          <button type="button" onClick={() => navigate("/dashboard/view-items")} className="secondary-btn">Cancel</button>
        </div>
      </form>
    </div>
  )
}
