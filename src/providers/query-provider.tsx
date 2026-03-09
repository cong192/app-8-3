"use client"; // Bắt buộc vì TanStack Query dùng React Context

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { useState } from "react";

export default function QueryProvider({
	children,
}: {
	children: React.ReactNode;
}) {
	// Khởi tạo QueryClient bên trong useState để đảm bảo mỗi phiên làm việc là duy nhất
	const [queryClient] = useState(
		() =>
			new QueryClient({
				defaultOptions: {
					queries: {
						staleTime: 60 * 1000, // Dữ liệu cũ sau 1 phút
					},
				},
			}),
	);

	return (
		<QueryClientProvider client={queryClient}>
			{children}
			{/* Cái "hình tròn tròn" sẽ hiện ở đây, mặc định chỉ hiện ở môi trường dev */}
			<ReactQueryDevtools initialIsOpen={false} buttonPosition="bottom-right" />
		</QueryClientProvider>
	);
}
