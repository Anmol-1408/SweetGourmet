"use client";

import React, { useEffect, useState, useCallback } from "react";
import { useUser } from "@clerk/nextjs";
import { ServerCartContent } from "./ServerCartContent";
import { CartSkeleton } from "./CartSkeleton";
import { trackCartView } from "@/lib/analytics";

interface Address {
  _id: string;
  name: string;
  email: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  default: boolean;
  createdAt: string;
}

interface UserOrder {
  _id: string;
  orderNumber: string;
  totalPrice: number;
  currency: string;
  status: string;
  orderDate: string;
  customerName: string;
  email: string;
}

interface UserData {
  addresses: Address[];
  orders: UserOrder[];
}

export function ClientCartContent() {
  const { user, isLoaded } = useUser();
  const [userData, setUserData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAddresses = useCallback(async () => {
    const response = await fetch("/api/user/addresses", {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Failed to load addresses");
    }

    const data: { addresses: Address[] } = await response.json();
    return data.addresses;
  }, []);

  const fetchUserData = useCallback(async () => {
    if (!isLoaded || !user) return;

    const userEmail = user.emailAddresses[0]?.emailAddress;
    if (!userEmail) {
      setError("Email not found. Please contact support.");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);

      const [response, addresses] = await Promise.all([
        fetch(`/api/user-data?email=${encodeURIComponent(userEmail)}`, {
          cache: "no-store",
        }),
        fetchAddresses(),
      ]);

      if (!response.ok) {
        throw new Error("Failed to fetch user data");
      }

      const data = await response.json();
      setUserData({ ...data, addresses });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load user data");
    } finally {
      setLoading(false);
    }
  }, [fetchAddresses, isLoaded, user]);

  const refreshAddresses = useCallback(async () => {
    const addresses = await fetchAddresses();
    setUserData((prev) =>
      prev ? { ...prev, addresses } : { addresses, orders: [] }
    );
  }, [fetchAddresses]);

  useEffect(() => {
    fetchUserData();
    // Track cart view
    if (user) {
      trackCartView(user.id);
    }
  }, [user, fetchUserData]);

  if (!isLoaded || loading) {
    return <CartSkeleton />;
  }

  if (error) {
    return (
      <div className="text-center py-10">
        <p className="text-red-500">{error}</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="text-center py-10">
        <p className="text-muted-foreground">
          Please sign in to view your cart.
        </p>
      </div>
    );
  }

  const userEmail = user.emailAddresses[0]?.emailAddress || "";

  return (
    <ServerCartContent
      userEmail={userEmail}
      userAddresses={userData?.addresses || []}
      userOrders={userData?.orders || []}
      onAddressesRefresh={refreshAddresses}
    />
  );
}
