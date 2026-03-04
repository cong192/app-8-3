"use client";

import * as React from "react";
import { toast } from "sonner";
import {
  Terminal,
} from "lucide-react";

// Import Components
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Calendar } from "@/components/ui/calendar";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";

export default function ComponentShowroom() {
  const [date, setDate] = React.useState<Date | undefined>(new Date());

  return (
    <div className="container mx-auto py-10 px-4 space-y-16 bg-background min-h-screen">
      <div className="space-y-2 border-b pb-8">
        <h1 className="text-4xl font-bold">Shadcn/UI Showroom</h1>
        <p className="text-muted-foreground">
          Ví dụ chi tiết cho từng component đã cài đặt.
        </p>
      </div>

      {/* 1. BUTTONS */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold underline underline-offset-8 decoration-primary">
          1. Buttons & Badges
        </h2>
        <div className="flex flex-wrap gap-4 items-center p-6 border rounded-xl">
          <Button>Default</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button disabled>Disabled</Button>
          <Badge>Default Badge</Badge>
          <Badge variant="outline">Outline Badge</Badge>
        </div>
      </section>

      {/* 2. FORMS & INPUTS */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">2. Form & Inputs</h2>
        <div className="grid md:grid-cols-2 gap-8 p-6 border rounded-xl">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Input Text</Label>
              <Input id="email" placeholder="Email của bạn..." />
            </div>
            <div className="flex items-center space-x-2 border p-3 rounded-md">
              <Checkbox id="terms" />
              <Label htmlFor="terms">Đồng ý điều khoản (Checkbox)</Label>
            </div>
            <div className="flex items-center justify-between border p-3 rounded-md">
              <Label>Chế độ tối (Switch)</Label>
              <Switch />
            </div>
          </div>
          <div className="space-y-6">
            <div className="space-y-2">
              <Label>Lựa chọn (Select)</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Chọn Framework" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="next">Next.js 16</SelectItem>
                  <SelectItem value="react">React 19</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Âm lượng (Slider)</Label>
              <Slider defaultValue={[50]} max={100} step={1} />
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEEDBACK & OVERLAYS */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">3. Feedback & Overlays</h2>
        <div className="grid md:grid-cols-2 gap-8 p-6 border rounded-xl">
          <div className="space-y-4">
            <Alert>
              <Terminal className="h-4 w-4" />
              <AlertTitle>Heads up!</AlertTitle>
              <AlertDescription>
                Hệ thống Next.js đang sử dụng Node v20.9.0+.
              </AlertDescription>
            </Alert>
            <div className="flex gap-4">
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="destructive">Mở Alert Dialog</Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Xác nhận xóa?</AlertDialogTitle>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Hủy</AlertDialogCancel>
                    <AlertDialogAction
                      onClick={() => toast.success("Đã xóa thành công!")}
                    >
                      Xóa
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>

              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline">Mở Side Sheet</Button>
                </SheetTrigger>
                <SheetContent>
                  <SheetHeader>
                    <SheetTitle>Cài đặt nhanh</SheetTitle>
                  </SheetHeader>
                  <div className="py-4 italic text-sm text-muted-foreground">
                    Panel nội dung nằm ở đây.
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <Avatar className="h-12 w-12">
                <AvatarImage src="https://github.com/shadcn.png" />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="outline" size="sm">
                      Hover me (Tooltip)
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Đây là Tooltip cực xịn!</TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            <div className="space-y-2">
              <Label>Tiến độ (Progress)</Label>
              <Progress value={70} />
            </div>
          </div>
        </div>
      </section>

      {/* 4. DATA & NAVIGATION */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">4. Data & Navigation</h2>
        <Card>
          <CardHeader>
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="#">Home</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>Showroom</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="otp">
              <TabsList>
                <TabsTrigger value="otp">Input OTP</TabsTrigger>
                <TabsTrigger value="calendar">Calendar</TabsTrigger>
              </TabsList>
              <TabsContent
                value="otp"
                className="py-6 flex flex-col items-center gap-4"
              >
                <Label>Nhập mã OTP của bạn</Label>
                <InputOTP maxLength={6}>
                  <InputOTPGroup>
                    <InputOTPSlot index={0} />
                    <InputOTPSlot index={1} />
                    <InputOTPSlot index={2} />
                  </InputOTPGroup>
                  <InputOTPSeparator />
                  <InputOTPGroup>
                    <InputOTPSlot index={3} />
                    <InputOTPSlot index={4} />
                    <InputOTPSlot index={5} />
                  </InputOTPGroup>
                </InputOTP>
              </TabsContent>
              <TabsContent
                value="calendar"
                className="flex justify-center py-4"
              >
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  className="rounded-md border shadow"
                />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </section>

      {/* 5. CONTENT LAYOUT */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">5. Layout & Content</h2>
        <div className="grid md:grid-cols-2 gap-8 p-6 border rounded-xl">
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>Accordion là gì?</AccordionTrigger>
              <AccordionContent>
                Là thành phần cho phép thu gọn/mở rộng nội dung một cách mượt
                mà.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>Thử Skeleton Loading?</AccordionTrigger>
              <AccordionContent>
                <div className="flex items-center space-x-4">
                  <Skeleton className="h-12 w-12 rounded-full" />
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-[200px]" />
                    <Skeleton className="h-4 w-[150px]" />
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          <ScrollArea className="h-[200px] w-full rounded-md border p-4">
            <div className="font-bold mb-4">Danh sách dài (Scroll Area)</div>
            {Array.from({ length: 20 }).map((_, i) => (
              <div key={i} className="text-sm py-1 border-b last:border-0">
                Dòng dữ liệu thứ {i + 1}
              </div>
            ))}
          </ScrollArea>
        </div>
      </section>
    </div>
  );
}
