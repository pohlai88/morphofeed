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
    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
      <label className="block text-sm font-medium text-parchment" htmlFor="email">
        Stay in touch
      </label>
      <p className="text-sm text-subtle">
        Share an email for product updates and collaboration news. (Demo form — no backend.)
      </p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id="email"
          type="email"
          placeholder="name@company.com"
          autoComplete="email"
          className="min-w-0 flex-1 rounded-full border border-white/[0.12] bg-canvas/80 px-4 py-3 text-parchment outline-none transition placeholder:text-subtle focus:border-brand-500"
          {...register("email")}
        />
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-full bg-brand-600 px-5 py-3 text-sm font-medium text-canvas transition hover:bg-brand-500 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Submitting…" : "Join"}
        </button>
      </div>
      {errors.email ? <p className="text-sm text-ember">{errors.email.message}</p> : null}
      {isSubmitSuccessful ? (
        <p className="text-sm text-brand-300">You are on the list.</p>
      ) : null}
    </form>
  );
}
