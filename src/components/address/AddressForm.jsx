
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createAddress,updateAddress} from "../../redux/features/address/addressThunks";

const initialFormData = {
  street: "",
  buildingName: "",
  city: "",
  state: "",
  country: "",
  pincode: ""
};

function AddressForm() {

  const [formData, setFormData] = useState(initialFormData);
  const [successMessage, setSuccessMessage] = useState("");

  const dispatch = useDispatch();

  const { saving, error, editingAddressId, addresses, updating } = useSelector(
    (state) => state.address
  );
  const editingAddress = addresses.find(
    (address) => address.addressId === editingAddressId
  );
  useEffect(() => {
   
    if (editingAddress) {
      setFormData({
        street: editingAddress.street,
        buildingName: editingAddress.buildingName,
        city: editingAddress.city,
        state: editingAddress.state,
        country: editingAddress.country,
        pincode: editingAddress.pincode
      });
    } else {
      setFormData(initialFormData);
    }
  }, [editingAddress]);
 
  function handleChange(e) {
    const { name, value } = e.target;

    setSuccessMessage("");

    setFormData({
      ...formData,
      [name]: value
    });
  }
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingAddressId) {

        await dispatch(
          updateAddress({
            addressId: editingAddressId,
            addressData: formData
          })
        ).unwrap();

        setSuccessMessage("Address updated successfully!");

      } else {

        await dispatch(createAddress(formData)).unwrap();

        setSuccessMessage("Address created successfully!");
      }

      setFormData(initialFormData);

    } catch (error) {
      console.log("Address Operation Failed", error);
    }
  };

  const fields = [
    { name: "street", label: "Street", placeholder: "Enter street name" },
    { name: "buildingName", label: "Building Name", placeholder: "Enter building name" },
    { name: "city", label: "City", placeholder: "Enter city" },
    { name: "state", label: "State", placeholder: "Enter state" },
    { name: "country", label: "Country", placeholder: "Enter country" },
    { name: "pincode", label: "Pincode", placeholder: "Enter pincode" }
  ];

  return (
    <div className=" mx-auto w-full max-w-2xl rounded-xl border border-neutral-200 bg-white p-5 shadow-sm sm:p-7">

      {/* Heading */}
      <div className="mb-7">
        <h2 className="text-xl font-semibold tracking-tight text-neutral-950">
          {editingAddressId ? "Edit Address" : "Add New Address"}
        </h2>

        <p className="mt-1.5 text-sm text-neutral-500">
          Enter your delivery address details below.
        </p>
      </div>

      {/* Success Message */}
      {successMessage && (
        <div className="mb-5 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
          {successMessage}
        </div>
      )}

      {/* Address Form */}
      <form onSubmit={handleSubmit}>

        <div className="grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2">

          {fields.map((field) => (
            <div key={field.name} className="flex flex-col gap-2">

              <label
                htmlFor={field.name}
                className="text-sm font-medium text-neutral-700"
              >
                {field.label}
              </label>

              <input
                type="text"
                id={field.name}
                name={field.name}
                placeholder={field.placeholder}
                value={formData[field.name]}
                onChange={handleChange}
                required
                className="h-11 w-full rounded-lg border border-neutral-200 bg-white px-3.5 text-sm text-neutral-900 outline-none transition-all placeholder:text-neutral-400 focus:border-neutral-950 focus:ring-2 focus:ring-neutral-950/10"
              />

            </div>
          ))}

        </div>

        {/* Error Message */}
        {error && (
          <p className="mt-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            {error}
          </p>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={saving || updating}
          className="mt-7 flex h-11 w-full items-center justify-center rounded-lg bg-neutral-950 px-5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {saving || updating
            ? "Please wait..."
            : editingAddressId
              ? "Update Address"
              : "Save Address"}
        </button>

      </form>

    </div>
  );
}

export default AddressForm;
