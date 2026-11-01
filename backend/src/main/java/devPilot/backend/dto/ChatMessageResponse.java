package devPilot.backend.dto;

import java.time.Instant;
import java.util.*;

import devPilot.backend.entity.MessageRole;

public record ChatMessageResponse(
    UUID id,
    MessageRole role,
    String content,
    List<CitationDto> citations,
    Instant createdAt
) {
    
}
