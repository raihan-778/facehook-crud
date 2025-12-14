import { useProfile } from "../../hooks/useProfile";

import { useRef } from "react";
import { actions } from "../../actions";
import EditIcon from "../../assets/icons/edit.svg";
import useAxios from "../../hooks/useAxios";

export const ProfileImage = () => {
  const { state, dispatch } = useProfile();
  const { api } = useAxios();
  const fileUploaderRef = useRef();

  const handleImageUpload = (event) => {
    event.preventDefault();
    fileUploaderRef.current.addEventListener("change", updateImageDisplay);

    fileUploaderRef.current.click();
  };

  const updateImageDisplay = async () => {
    try {
      const formdata = new FormData();
      for (const file of fileUploaderRef.current.files) {
        formdata.append("avatar", file);
      }
      const response = await api.post(
        `${import.meta.env.VITE_SERVER_BASE_URL}/profile/${
          state?.user?.id
        }/avatar`,
        formdata
      );

      dispatch({ type: actions.profile.IMAGE_UPDATED, data: response.data });
    } catch (err) {
      dispatch({ type: actions.profile.DATA_FETCH_ERROR, error: err.message });
    }
  };

  return (
    <div className="relative mb-8 max-h-45 max-w-45 rounded-full lg:mb-11 lg:h-[218px] lg:w-[218px]">
      <img
        className="h-full object-cover w-full rounded-full"
        src={`${import.meta.env.VITE_SERVER_BASE_URL}/${state?.user?.avatar}`}
        alt="sumit saha"
      />

      <form id="form" encType="multipart/form-data">
        {" "}
        <button
          type="submit"
          onClick={handleImageUpload}
          className="flex-center absolute bottom-4 right-4 h-7 w-7 rounded-full bg-black/50 hover:bg-black/80"
        >
          <img src={EditIcon} alt="Edit" />
        </button>
        <input id="file" type="file" ref={fileUploaderRef} hidden />
      </form>
    </div>
  );
};
