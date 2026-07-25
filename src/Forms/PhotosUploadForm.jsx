import React, { useState } from 'react'
import { UploadCloud } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { useTripContext } from '../Context/TripsContext';
import { useTripId } from '../Hooks/useTripId';
import toast from 'react-hot-toast';
export default function PhotosUploadForm() {
      const { register } = useForm()
      const { dispatch } = useTripContext()
      const trip = useTripId()
      return (
            <form>
                  <div className="border-2 border-dashed border-gray-300 rounded-2xl h-72 flex flex-col justify-center items-center">
                        <UploadCloud className="text-primary mb-3" size={42} />

                        <h4 className="font-medium text-lg">
                              Upload a cover photo for your trip
                        </h4>
                        <p className="text-gray-500 text-sm mt-2">JPG, PNG up to 5MB</p>
                        <input
                              id="cover-image"
                              type="file"
                              accept="image/*"
                              multiple
                              className="hidden disabled:bg-gray-300"
                              {...register("cover-image")}
                              onChange={(e) => {
                                    const file = e.target.files[0];
                                    if (!file) return;
                                    const preview = URL.createObjectURL(file)
                                    console.log(preview)
                                    dispatch({ type: "uploadPhotos", payload: { id: trip.id, photo: preview, photoId: crypto.randomUUID() } })
                                    toast.success("Photo Upload Successfully")
                              }}
                        />

                        <label
                              htmlFor="cover-image"
                              className="mt-6 px-5 py-2 border rounded-xl text-primary border-primary cursor-pointer hover:bg-primary hover:text-white transition"
                        >
                              Choose Image
                        </label>
                  </div>
            </form>
      )
}
