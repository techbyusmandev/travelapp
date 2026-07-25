export async function getCoordinates(city) {
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?city=${encodeURIComponent(
        city,
      )}&format=json&limit=1`,
      {
        headers: {
          Accept: "application/json",
        },
      },
    );

    if (!res.ok) throw new Error("Failed to fetch coordinates");

    const data = await res.json();

    if (data.length === 0) {
      throw new Error("City not found");
    }

    return {
      lat: Number(data[0].lat),
      lng: Number(data[0].lon),
      displayName: data[0].display_name,
    };
  } catch (err) {
    console.error(err);
    return null;
  }
}
