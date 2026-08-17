from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity


def recommend_startups(startups, startup_name):

    if not startups:
        return []

    # --------------------------------------------------
    # 1. Create searchable text for every startup
    # --------------------------------------------------

    combined_text = []

    for startup in startups:

        industry = startup.get("industry", "")
        description = startup.get("description", "")

        services_offered = startup.get("services_offered", [])
        services_needed = startup.get("services_needed", [])

        # Handle both lists and strings safely
        if isinstance(services_offered, list):
            offered_text = " ".join(services_offered)
        else:
            offered_text = str(services_offered)

        if isinstance(services_needed, list):
            needed_text = " ".join(services_needed)
        else:
            needed_text = str(services_needed)

        text = (
            f"{industry} "
            f"{description} "
            f"{offered_text} "
            f"{needed_text}"
        )

        combined_text.append(text)

    # --------------------------------------------------
    # 2. Convert startup information into TF-IDF vectors
    # --------------------------------------------------

    vectorizer = TfidfVectorizer(stop_words="english")

    tfidf_matrix = vectorizer.fit_transform(combined_text)

    # --------------------------------------------------
    # 3. Calculate cosine similarity
    # --------------------------------------------------

    similarity = cosine_similarity(tfidf_matrix)

    # --------------------------------------------------
    # 4. Find the startup requesting recommendations
    # --------------------------------------------------

    index = None

    for i, startup in enumerate(startups):

        if startup.get("startup_name", "").lower() == startup_name.lower():
            index = i
            break

    if index is None:
        return []

    # --------------------------------------------------
    # 5. Sort startups by similarity score
    # --------------------------------------------------

    scores = list(enumerate(similarity[index]))

    scores = sorted(
        scores,
        key=lambda x: x[1],
        reverse=True
    )

    # --------------------------------------------------
    # 6. Generate recommendations
    # --------------------------------------------------

    recommendations = []

    source = startups[index]

    source_industry = str(
        source.get("industry", "")
    ).lower()

    source_description = str(
        source.get("description", "")
    ).lower()

    source_offered = source.get("services_offered", [])
    source_needed = source.get("services_needed", [])

    if not isinstance(source_offered, list):
        source_offered = [str(source_offered)]

    if not isinstance(source_needed, list):
        source_needed = [str(source_needed)]

    source_offered = [
        str(x).lower() for x in source_offered
    ]

    source_needed = [
        str(x).lower() for x in source_needed
    ]

    for i, score in scores[1:6]:

        matched_startup = startups[i]

        matched_industry = str(
            matched_startup.get("industry", "")
        ).lower()

        matched_description = str(
            matched_startup.get("description", "")
        ).lower()

        matched_offered = matched_startup.get(
            "services_offered", []
        )

        matched_needed = matched_startup.get(
            "services_needed", []
        )

        if not isinstance(matched_offered, list):
            matched_offered = [str(matched_offered)]

        if not isinstance(matched_needed, list):
            matched_needed = [str(matched_needed)]

        matched_offered = [
            str(x).lower() for x in matched_offered
        ]

        matched_needed = [
            str(x).lower() for x in matched_needed
        ]

        # --------------------------------------------------
        # Find matching services
        # --------------------------------------------------

        matched_services = []

        for service in source_offered:
            for other_service in matched_needed:

                if (
                    service in other_service
                    or other_service in service
                ):
                    matched_services.append(service)

        for service in source_needed:
            for other_service in matched_offered:

                if (
                    service in other_service
                    or other_service in service
                ):
                    if service not in matched_services:
                        matched_services.append(service)

        # --------------------------------------------------
        # Generate explanation
        # --------------------------------------------------

        reasons = []

        if (
            source_industry
            and matched_industry
            and (
                source_industry in matched_industry
                or matched_industry in source_industry
            )
        ):
            reasons.append(
                "Strong industry compatibility"
            )

        if matched_services:
            reasons.append(
                "Services match their requirements"
            )

        # Check for common meaningful words
        source_words = set(
            source_description.split()
        )

        matched_words = set(
            matched_description.split()
        )

        common_words = (
            source_words & matched_words
        )

        # Ignore very short words
        meaningful_words = [
            word for word in common_words
            if len(word) > 4
        ]

        if meaningful_words:
            reasons.append(
                "Similar business focus and requirements"
            )

        # Always give the user an explanation
        if not reasons:
            if score >= 0.7:
                reasons.append(
                    "Very high overall profile similarity"
                )
            elif score >= 0.4:
                reasons.append(
                    "Good overall profile similarity"
                )
            else:
                reasons.append(
                    "Some similarity in startup requirements"
                )

        # --------------------------------------------------
        # Final recommendation object
        # --------------------------------------------------

        recommendations.append({
            "startup": matched_startup.get(
                "startup_name", ""
            ),
            "score": round(float(score), 2),
            "score_percentage": round(
                float(score) * 100
            ),
            "reasons": reasons[:3],
            "matched_services": matched_services[:5]
        })

    return recommendations