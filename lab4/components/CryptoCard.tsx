import { StyleSheet, Text, View, Image } from "react-native";
import { Coin } from "../types/crypto";

interface CryptoCardProps {
  coin: Coin;
}

export function CryptoCard({ coin }: CryptoCardProps) {
  const priceChangeColor =
    coin.price_change_percentage_24h === null
      ? "#999"
      : coin.price_change_percentage_24h >= 0
        ? "#27ae60"
        : "#e74c3c";

  const priceChangeText =
    coin.price_change_percentage_24h === null
      ? "N/A"
      : `${coin.price_change_percentage_24h >= 0 ? "+" : ""}${coin.price_change_percentage_24h.toFixed(2)}%`;

  return (
    <View style={styles.card}>
      <View style={styles.rankBadge}>
        <Text style={styles.rankText}>#{coin.market_cap_rank}</Text>
      </View>

      <Image source={{ uri: coin.image }} style={styles.image} />

      <View style={styles.info}>
        <Text style={styles.name}>{coin.name}</Text>
        <Text style={styles.symbol}>{coin.symbol.toUpperCase()}</Text>
      </View>

      <View style={styles.priceContainer}>
        <Text style={styles.price}>${coin.current_price.toFixed(2)}</Text>
        <Text style={[styles.change, { color: priceChangeColor }]}>
          {priceChangeText}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    marginHorizontal: 16,
    marginVertical: 6,
    padding: 16,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  rankBadge: {
    backgroundColor: "#f0f0f0",
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginRight: 12,
  },
  rankText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#666",
  },
  image: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  symbol: {
    fontSize: 13,
    color: "#999",
    marginTop: 2,
  },
  priceContainer: {
    alignItems: "flex-end",
  },
  price: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  change: {
    fontSize: 13,
    fontWeight: "500",
    marginTop: 2,
  },
});
