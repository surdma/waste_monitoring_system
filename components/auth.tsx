"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

const AuthSection = () => {
  const translate = useTranslations("Auth");

  return (
    <div className="flex w-full max-w-sm flex-col gap-6">
      <Tabs defaultValue="sign-in">
        <TabsList>
          <TabsTrigger value="sign-in" className="cursor-pointer">
            {translate("signin")}
          </TabsTrigger>
          <TabsTrigger value="sign-up" className="cursor-pointer">
            {translate("signup")}
          </TabsTrigger>
        </TabsList>
        <TabsContent value="sign-in" className="w-full max-w-sm">
          <LoginSection translate={translate} />
        </TabsContent>
        <TabsContent value="sign-up">
          <RegisterSection translate={translate} />
        </TabsContent>
      </Tabs>
    </div>
  );
};

interface AuthProps {
  translate: ReturnType<typeof useTranslations>;
}

const LoginSection: React.FC<AuthProps> = ({ translate }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-center text-2xl">
          {translate("welcome_back")}
        </CardTitle>
        <CardDescription>
          {translate("signin_card_description")}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form className="flex flex-col gap-6" method="post">
          <div className="grid gap-2">
            <Label htmlFor="hospital_id">
              {translate("label_hospital_id")}
            </Label>
            <Input
              id="hospital_id"
              type="text"
              placeholder={translate("placeholder_hospital_id")}
              required
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">{translate("label_password")}</Label>
            <Input
              id="password"
              type="password"
              placeholder="*****************"
              required
            />
          </div>
          <div className="flex items-center">
            <Link
              href="#"
              className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
              title=""
            >
              {translate("signin_link_forgot_password")}
            </Link>
          </div>
        </form>
      </CardContent>
      <CardFooter className="flex-col gap-2">
        <Button type="submit" className="w-full">
          {translate("signin")}
        </Button>
        <Button
          variant="outline"
          className="w-full cursor-pointer"
          onClick={() => {
            window.location.href = "dashboard";
          }}
        >
          {translate("signin_button_google")}
        </Button>
      </CardFooter>
    </Card>
  );
};

const RegisterSection: React.FC<AuthProps> = ({ translate }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-center text-2xl">
          {translate("signup_card_title")}
        </CardTitle>
        <CardDescription>
          {translate("signup_card_description")}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form className="flex flex-col gap-6" method="post">
          <div className="grid gap-2">
            <Label htmlFor="full_name">{translate("label_fullname")}</Label>
            <Input
              id="full_name"
              type="text"
              placeholder={translate("signup_placeholder_fullname")}
              required
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email">{translate("label_email")}</Label>
            <Input
              id="email"
              type="email"
              placeholder={translate("signup_placeholder_email")}
              required
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">{translate("label_password")}</Label>
            <Input
              id="password"
              type="password"
              placeholder="********************"
              required
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="c_password">
              {translate("label_confirm_password")}
            </Label>
            <Input
              id="c_password"
              type="c_password"
              placeholder="********************"
              required
            />
          </div>
        </form>
      </CardContent>
      <CardFooter className="flex-col gap-2 ">
        <Button type="submit" className="w-full">
          {translate("signup_button_register")}
        </Button>
        <Button
          variant="outline"
          className="w-full cursor-pointer"
          onClick={() => {
            window.location.href = "dashboard";
          }}
        >
          {translate("signup_button_google")}
        </Button>
      </CardFooter>
    </Card>
  );
};

export { AuthSection, LoginSection };
