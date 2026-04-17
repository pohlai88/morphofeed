import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

const newsletterSchema = z.object({
  email: z.string().email("Enter a valid email address"),
});

type NewsletterValues = z.infer<typeof newsletterSchema>;

export function NewsletterForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<NewsletterValues>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: { email: "" },
  });

  const onSubmit = async () => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    reset();
  };

  return (
    <form className="space-y-3" onSubmit={handleSubmit(onSubmit)}>
      <label className="block text-sm font-medium" htmlFor="email">
        Product updates
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id="email"
          type="email"
          placeholder="name@company.com"
          className="min-w-0 flex-1 rounded-full border border-black/10 bg-paper px-4 py-3 outline-none transition focus:border-brand-500"
          {...register("email")}
        />
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-full bg-ink px-5 py-3 text-sm font-medium text-paper transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Submitting..." : "Join"}
        </button>
      </div>
      {errors.email ? <p className="text-sm text-red-700">{errors.email.message}</p> : null}
      {isSubmitSuccessful ? <p className="text-sm text-brand-700">You are on the list.</p> : null}
    </form>
  );
}
