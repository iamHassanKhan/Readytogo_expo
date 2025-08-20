import { useRouter } from "expo-router";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../src/context/AuthContext";

export default function Index() {
  const router = useRouter();
  const auth = useContext(AuthContext);
  const [mounted, setMounted] = useState(false);

 
  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return; 
    if (auth?.user) {
      router.replace("/screens/profile");
    } else {
      router.replace("/screens/login");
    }
  }, [mounted, auth?.user]);

  return null; 
}
