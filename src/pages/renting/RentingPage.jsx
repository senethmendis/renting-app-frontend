import { useEffect, useState } from "react";
import { getListOfItemsService, deleteItemService } from "../../service";
import { Link } from "react-router-dom";
import { Link as NewLink, Trash } from "lucide-react";
import { Badge } from "../../components";
import { toast } from "react-toastify";

const RentingPage = () => {
  const [dataList, setDataList] = useState([]);

  const deleteNotify = (msg) => toast.success(msg);

  useEffect(() => {
    getItemList().then((data) => {
      setDataList(data?.items);
      console.log(data.items);
    });
  }, []);

  const getItemList = async () => {
    const response = await getListOfItemsService();
    return response.data;
  };

  const handleDelete = async (itemId) => {
    try {
      await deleteItemService(itemId).then(() =>
        getItemList().then((data) => {
          setDataList(data?.items);
          deleteNotify("Item deleted successfully");
        })
      );
    } catch (error) {
      console.error("Error deleting item:", error);
    }
  };

  return (
    <div className="py-3 px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <Link
          to="/renting/add"
          className="bg-blue-600 hover:bg-blue-800 flex justify-center items-center text-white font-semibold py-2 px-4 rounded-md h-16 w-auto"
        >
          Add New Renting
        </Link>
      </div>

      <div className="flex flex-col p-10 bg-white rounded-lg border border-gray-300 mt-10">
        <div className="-m-1.5 overflow-x-auto">
          <div className="p-1.5 min-w-full inline-block align-middle">
            <div className="overflow-hidden">
              <table className="min-w-full divide-y divide-gray-200">
                <thead>
                  <tr>
                    <th
                      scope="col"
                      className="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase"
                    >
                      Name
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase"
                    >
                      Added Date
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase"
                    >
                      Note
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase"
                    >
                      Amount
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase"
                    >
                      Balance
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase"
                    >
                      Paid
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-end text-xs font-medium text-gray-500 uppercase"
                    >
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {dataList?.length === 0 && (
                    <tr>
                      <td
                        colSpan="7"
                        className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-800 text-center"
                      >
                        No Data Found
                      </td>
                    </tr>
                  )}
                  {dataList?.map((items) => (
                    <tr key={items?._id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-800">
                        {items?.name}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                        {items?.date?.split("T")[0] || "N / A"}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                        {items?.note || "N / A"}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                        {items?.amount}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                        {items?.balance}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                        <Badge color={items?.fullyPaid ? "green" : "red"}>
                          {items?.fullyPaid ? "Yes" : "No"}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 flex justify-end items-center whitespace-nowrap text-center text-sm font-medium">
                        <Link
                          className=" bg-blue-600 hover:bg-blue-800 p-1 rounded-md"
                          to={`/renting/edit/${items?._id}`}
                        >
                          <NewLink size={14} color="white" />
                        </Link>
                        <button
                          className="mx-2 bg-red-500 text-white p-1 rounded-md"
                          onClick={() => handleDelete(items?._id)}
                        >
                          <Trash size={14} color="white" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RentingPage;
