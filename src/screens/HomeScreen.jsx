import React, { useEffect, useState } from "react";
import { View, FlatList, ActivityIndicator } from "react-native";
import NewsCard from "../components/NewsCard";
import { getNews } from "../api/newsApi";

export default function HomeScreen({ navigation }) {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const data = await getNews();
      setNews(data);
      setLoading(false);
    }
    load();
  }, []);

  if (loading) return <ActivityIndicator size="large" style={{ marginTop: 30 }} />;

  return (
    <FlatList
      data={news}
      keyExtractor={(_, index) => index.toString()}
      renderItem={({ item }) => (
        <NewsCard
          item={item}
          onPress={() => navigation.navigate("Details", { url: item.url })}
        />
      )}
    />
  );
}
